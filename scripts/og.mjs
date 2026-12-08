// Genera las imágenes que se ven al compartir la web (WhatsApp, redes, correo):
// public/og.jpg (toda la web) y public/og-don-dolindo.jpg (campaña), de 1200×630.
// Plantillas en scripts/og/*.html. Requiere Playwright con Chromium instalado.
// Uso: node scripts/og.mjs   (con Playwright global: NODE_PATH=$(npm root -g) node scripts/og.mjs)
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

// Playwright puede estar instalado global (NODE_PATH) o en el proyecto.
const { chromium } = createRequire(import.meta.url)("playwright");

const plantillas = { home: "og.jpg", "don-dolindo": "og-don-dolindo.jpg" };
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [nombre, salida] of Object.entries(plantillas)) {
  await page.goto(new URL(`og/${nombre}.html`, import.meta.url).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL(`../public/${salida}`, import.meta.url)), type: "jpeg", quality: 86 });
  console.log(`public/${salida}`);
}
await browser.close();
