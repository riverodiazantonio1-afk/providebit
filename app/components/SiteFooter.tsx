"use client";

import Link from "next/link";
import { site } from "../lib/site";
import { openCookieSettings } from "./CookieConsent";

export function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="footerTop">
        <div className="footerBrand">
          <img src="/brand/providebit-horizontal-negativo.svg" alt="Providebit" width="2377" height="598" />
          <p>«Todo lo bueno nos pertenece»: rescatamos lo bueno de todo esfuerzo humano y lo traemos hacia Cristo.</p>
        </div>
        <p className="footerDetails">
          <strong>{site.name}</strong><br />
          Asociación cultural legalmente constituida en Navarra, España<br />
          Web: {site.domain}<br />
          Correo: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>

      <div className="footerBottom">
        <nav aria-label="Información legal">
          <Link href="/contacto">Contacto</Link>
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/politica-privacidad">Política de privacidad</Link>
          <Link href="/politica-cookies">Política de cookies</Link>
          <button type="button" onClick={openCookieSettings}>Configurar cookies</button>
        </nav>
        <p>© 2026 {site.name}. Todos los derechos reservados.</p>
      </div>
      <p className="footerCredit">
        Foto de portada: Giles Laurent,{" "}
        <a href="https://commons.wikimedia.org/wiki/File:018_Human_looking_at_the_stars_during_Perseids_with_the_Milky_Way_in_the_background_Photo_by_Giles_Laurent.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.
      </p>
    </footer>
  );
}
