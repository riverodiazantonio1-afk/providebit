import type { Metadata } from "next";
import { CookieConsent } from "./components/CookieConsent";
import { SiteFooter } from "./components/SiteFooter";
import { SiteNav } from "./components/SiteNav";
import "./tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://providebit.es"),
  title: "Providebit | Asociación Cultural",
  description: "Providebit acoge, respalda y da cobertura a proyectos católicos de difusión del Evangelio.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.png", type: "image/png" }],
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Providebit | Asociación Cultural",
    description: "Proyectos apostólicos que ayudan a conocer la Palabra de Dios, ponerla por obra y transmitir su amor.",
    siteName: "Providebit",
    locale: "es_ES",
    type: "website",
    // Plantilla: scripts/og/home.html (se regenera con scripts/og.mjs).
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Providebit: proyectos apostólicos que echan raíces." }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

// Estructura común a todas las páginas: menú, contenido, pie y aviso de cookies.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
        <CookieConsent />
      </body>
    </html>
  );
}
