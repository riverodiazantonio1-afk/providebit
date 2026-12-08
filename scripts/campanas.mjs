// Calcula lo recaudado en cada campaña de data/campanas.json y lo escribe en
// public/campanas/<campaña>.json, que la web lee al compilarse.
//
// Cuenta los pagos completados con el enlace de pago de Stripe de la campaña
// («paymentLinkId», o se busca por la URL de «enlacePago») y les suma «otrasAportaciones» (transferencias, efectivo…).
// Necesita la variable STRIPE_KEY: una clave restringida de Stripe con permiso
// de solo lectura en «Checkout Sessions» y «Payment Links». Sin ella, o sin
// enlace de pago, solo cuenta «otrasAportaciones».
//
// Uso: STRIPE_KEY=rk_live_... node scripts/campanas.mjs

import { mkdir, readFile, writeFile } from "node:fs/promises";

const key = process.env.STRIPE_KEY;
const campanas = JSON.parse(await readFile(new URL("../data/campanas.json", import.meta.url), "utf8"));

async function stripe(path, params = {}) {
  const url = new URL(`https://api.stripe.com/v1/${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { headers: { Authorization: `Bearer ${key}` } });
  if (!res.ok) throw new Error(`Stripe ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

/** Recorre todas las páginas de un listado de Stripe. */
async function* listar(path, params) {
  let starting_after;
  do {
    const page = await stripe(path, { ...params, limit: 100, ...(starting_after && { starting_after }) });
    yield* page.data;
    starting_after = page.has_more ? page.data.at(-1).id : undefined;
  } while (starting_after);
}

/** Busca el id (plink_…) del enlace de pago a partir de su URL pública. */
async function idDelEnlace(enlace) {
  for await (const link of listar("payment_links", {})) {
    if (link.url === enlace) return link.id;
  }
  throw new Error(`No hay ningún enlace de pago en Stripe con la URL ${enlace}`);
}

await mkdir(new URL("../public/campanas/", import.meta.url), { recursive: true });

async function recaudado(campana) {
  let cents = 0;
  let donaciones = 0;
  const id = campana.paymentLinkId || (await idDelEnlace(campana.enlacePago));
  for await (const s of listar("checkout/sessions", { payment_link: id, status: "complete" })) {
    if (s.payment_status !== "paid" || s.currency !== campana.moneda) continue;
    cents += s.amount_total;
    donaciones += 1;
  }
  return { recaudado: Math.round(cents / 100 + (campana.otrasAportaciones ?? 0)), donaciones };
}

for (const [slug, campana] of Object.entries(campanas)) {
  let datos = { recaudado: campana.otrasAportaciones ?? 0, donaciones: 0 };

  if (key && campana.enlacePago) {
    try {
      datos = await recaudado(campana);
    } catch (error) {
      // Si Stripe falla, se conserva lo que ya está publicado para no mostrar 0 €.
      console.log(`::warning::${slug}: no se pudo consultar Stripe (${error.message}); se mantiene el último total publicado.`);
      const publicado = await fetch(`https://providebit.es/campanas/${slug}.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      if (publicado) datos = { recaudado: publicado.recaudado, donaciones: publicado.donaciones };
    }
  } else {
    console.log(`${slug}: sin STRIPE_KEY o sin enlacePago; solo se cuentan otrasAportaciones.`);
  }

  const resultado = { objetivo: campana.objetivo, ...datos };
  await writeFile(new URL(`../public/campanas/${slug}.json`, import.meta.url), JSON.stringify(resultado, null, 2) + "\n");
  console.log(`${slug}: ${resultado.recaudado} € de ${resultado.objetivo} € (${resultado.donaciones} donaciones con Stripe)`);
}
