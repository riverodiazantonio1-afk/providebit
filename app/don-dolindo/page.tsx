import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../components/PageHeader";
import { Meta } from "../components/Meta";
import { Sello } from "../components/Sello";
import { ArrowIcon } from "../components/icons";
import { euros, progreso } from "../lib/campanas";

// Campaña para la primera edición de la Editorial Providebit.
// Objetivo y enlace de pago: data/campanas.json.
const titulo = "Los cuatro Evangelios comentados por Don Dolindo";
const meta = progreso("don-dolindo");

// La lámina de Don Dolindo se añade en public/images/don-dolindo.jpg; hasta entonces, una foto de lectura.
const imagen = existsSync(join(process.cwd(), "public/images/don-dolindo.jpg"))
  ? { src: "/images/don-dolindo.jpg", alt: "Retrato de Don Dolindo Ruotolo, con sotana, gafas redondas y las manos juntas." }
  : { src: "/images/lectura-formacion.jpg", alt: "" };

export const metadata: Metadata = {
  title: "Los Evangelios de Don Dolindo | Providebit",
  description: `Ayúdanos a editar el comentario de Don Dolindo Ruotolo a los cuatro Evangelios. Meta: ${euros(meta.objetivo)}.`,
  alternates: { canonical: "/don-dolindo/" },
  openGraph: {
    title: "Los cuatro Evangelios, comentados por Don Dolindo",
    description: "La primera obra de la Editorial Providebit. Ayúdanos a hacerla posible.",
    url: "/don-dolindo/",
    siteName: "Providebit",
    locale: "es_ES",
    type: "website",
    // Plantilla: scripts/og/don-dolindo.html (se regenera con scripts/og.mjs).
    images: [{ url: "/og-don-dolindo.jpg", width: 1200, height: 630, alt: "Don Dolindo Ruotolo y Nápoles antigua: los cuatro Evangelios, comentados por Don Dolindo." }],
  },
  twitter: { card: "summary_large_image", images: ["/og-don-dolindo.jpg"] },
};

export default function DonDolindo() {
  return (
    <main>
      <PageHeader
        title="Los cuatro Evangelios, comentados por Don Dolindo."
        text={`La primera obra de la Editorial Providebit. Necesitamos ${euros(meta.necesario)} para que esta edición salga a la luz.`}
        aside={<Meta titulo={titulo} {...meta} className="pageHeaderMeta" />}
        variant={existsSync(join(process.cwd(), "public/images/napoles.jpg")) ? "napoles" : "noche"}
      />

      <section className="section etapa intro">
        <Sello name="contenidos" tilt={6} className="etapaSello" />
        <div className="introGrid">
          <div className="introHead">
            <h2>Un sacerdote que vivió de la Palabra.</h2>
            <figure className="artwork introArtwork">
              <img src={imagen.src} alt={imagen.alt} width="832" height="1088" />
              <figcaption>«Jesús, ocúpate tú.» <cite>Don Dolindo Ruotolo (1882–1970)</cite></figcaption>
            </figure>
          </div>
          <div className="introText">
            <p className="lead">Don Dolindo Ruotolo fue un sacerdote de Nápoles que dedicó buena parte de su vida a comentar la Sagrada Escritura, página a página, para que cualquiera pudiera meditarla.</p>
            <p>Muchos lo conocen por su acto de abandono, «Jesús, ocúpate tú». Ese mismo abandono confiado en Dios atraviesa sus comentarios: no son un estudio frío, sino una lectura orante que lleva a la vida.</p>
            <p>Queremos empezar la Editorial Providebit con su comentario a los cuatro Evangelios: Mateo, Marcos, Lucas y Juan. Es la puerta de entrada a su obra y al corazón del Evangelio.</p>
          </div>
        </div>
      </section>

      <section className="section support">
        <div className="supportHead">
          <h2>Ayúdanos a dar el primer paso.</h2>
        </div>
        <div className="supportContent">
          <p className="supportLead">Con {euros(meta.necesario)} podemos sacar adelante esta primera edición. Cualquier aportación, grande o pequeña, nos acerca a la meta.</p>
          <p>¿Por qué la meta es de {euros(meta.objetivo)}? Stripe, la plataforma de pago, cobra una pequeña comisión por cada donación (en torno al 1,5 % más 0,25 €). Los {euros(meta.objetivo - meta.necesario)} de más cubren esas comisiones, para que lleguen íntegros los {euros(meta.necesario)} que cuesta la edición.</p>
          <p>El contador se actualiza solo poco después de cada donación.</p>
          <div className="actions">
            <a className="button buttonLight" href={meta.enlace}>Donar a este proyecto <ArrowIcon /></a>
            <Link className="button buttonGhost" href="/contacto">Colaborar de otra forma</Link>
          </div>
          <p className="supportNote">Actualmente, las aportaciones a Providebit no dan derecho a deducción fiscal.</p>
        </div>
      </section>
    </main>
  );
}
