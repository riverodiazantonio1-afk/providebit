// Iconos SVG en línea. Toman el color del texto que los rodea.

type IconProps = { size?: number };

export function LinkedInIcon({ size = 18 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function SubstackIcon({ size = 11 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M22.54 8.25H1.46V5.4h21.08v2.85zM1.46 10.8V24L12 18.11 22.54 24V10.8H1.46zM22.54 0H1.46v2.84h21.08V0z" />
    </svg>
  );
}

export function GlobeIcon({ size = 11 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2c2.8 3 4.2 6.3 4.2 10S14.8 19 12 22c-2.8-3-4.2-6.3-4.2-10S9.2 5 12 2z" />
    </svg>
  );
}

/** Flecha de acción («→» o «↓»), dibujada con el mismo trazo que el resto de iconos. */
export function ArrowIcon({ size = 14, direction = "right" }: IconProps & { direction?: "right" | "down" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="arrowIcon" style={direction === "down" ? { transform: "rotate(90deg)" } : undefined}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}
