import { PageHeader } from "../components/PageHeader";
import { site } from "../lib/site";
import { ContactForm } from "./ContactForm";
import { Sello } from "../components/Sello";

export default function Contacto() {
  return (
    <main>
      <PageHeader
        title="Hablemos de una obra que pueda dar fruto."
        text="Cuéntanos en qué podemos ayudarte o cómo te gustaría colaborar. Te responderemos lo antes posible."
        sello="palabra"
      />

      <section className="contactContent">
        <div className="contactAside">
          <Sello name="amor" tilt={5} className="asideSello" />
          <h2>Estamos para escucharte.</h2>
          <p>Si prefieres, también puedes escribirnos directamente a <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <p>Providebit es una asociación cultural legalmente constituida en Navarra, España.</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
