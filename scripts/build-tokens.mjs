// Genera app/tokens.css a partir de design/tokens.json, copia de los tokens del
// sistema de diseño de Providebit (artefacto «Providebit · Sistema de diseño»).
// Uso: npm run tokens. No edites app/tokens.css a mano: cambia tokens.json y regenera.
import { readFileSync, writeFileSync } from "node:fs";

const tokens = JSON.parse(readFileSync(new URL("../design/tokens.json", import.meta.url), "utf8"));

// "{paper}" → "var(--paper)"
const value = (v) => String(v).replace(/\{([\w-]+)\}/g, "var(--$1)");
const block = (title, list) => [`  /* ${title} */`, ...list.map((t) => `  --${t.name}: ${value(t.value)};`)];

const lines = [
  "/* Archivo generado por scripts/build-tokens.mjs desde design/tokens.json. No lo edites a mano. */",
  "",
  ":root {",
  ...block("Color", tokens.color.tokens),
  "",
  ...block("Espaciado", tokens.spacing.tokens),
  "",
  ...block("Radios", tokens.radius.tokens),
  "",
  ...block("Maquetación", tokens.layout.tokens),
  "",
  "  /* Familias */",
  `  --font-sans: ${tokens.type.families.sans};`,
  `  --font-display: ${tokens.type.families.display};`,
  "",
  "  /* Estilos de texto: tamaño, interlineado y peso */",
];
for (const group of tokens.type.groups) {
  for (const s of group.styles) {
    lines.push(`  --text-${s.name}: ${s.fontSize};`);
    lines.push(`  --leading-${s.name}: ${s.lineHeight};`);
    lines.push(`  --weight-${s.name}: ${s.fontWeight};`);
    if (s.letterSpacing) lines.push(`  --tracking-${s.name}: ${s.letterSpacing};`);
  }
}
lines.push("}", "");

writeFileSync(new URL("../app/tokens.css", import.meta.url), lines.join("\n"));
console.log("app/tokens.css generado");
