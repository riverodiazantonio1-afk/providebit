// Campañas de recaudación. La configuración (objetivo, enlace de pago de Stripe,
// otras aportaciones) está en data/campanas.json; lo recaudado lo calcula
// scripts/campanas.mjs antes de cada publicación (ver .github/workflows/deploy.yml).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import campanas from "../../data/campanas.json";
import { site } from "./site";

export type Progreso = {
  /** Lo que cuesta el proyecto, sin comisiones. */
  necesario: number;
  /** La meta que se muestra: lo necesario más las comisiones de Stripe. */
  objetivo: number;
  recaudado: number;
  donaciones: number;
  /** 0–100, para la barra. */
  porcentaje: number;
  /** Enlace de pago de la campaña; si aún no existe, el general de donaciones. */
  enlace: string;
};

export function progreso(slug: keyof typeof campanas): Progreso {
  const config = campanas[slug];
  const archivo = join(process.cwd(), "public", "campanas", `${slug}.json`);
  const datos = existsSync(archivo)
    ? (JSON.parse(readFileSync(archivo, "utf8")) as { recaudado: number; donaciones: number })
    : { recaudado: config.otrasAportaciones, donaciones: 0 };
  return {
    necesario: config.necesario,
    objetivo: config.objetivo,
    recaudado: datos.recaudado,
    donaciones: datos.donaciones,
    porcentaje: Math.min(100, Math.round((datos.recaudado / config.objetivo) * 100)),
    enlace: config.enlacePago || site.donationUrl,
  };
}

export const euros = (n: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: true }).format(n);
