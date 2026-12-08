import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../components/PageHeader";
import { Meta } from "../components/Meta";
import { Lecturas } from "../components/Lecturas";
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

// Fechas contrastadas con las Acta Apostolicae Sedis, Cathopedia, ACI Stampa y la archidiócesis de Nápoles.
const historia = [
  { year: "1882", text: "Nace en Nápoles el 6 de octubre, en una familia numerosa que pasa hambre." },
  { year: "1905", text: "Es ordenado sacerdote en la Congregación de la Misión." },
  { year: "1907", text: "Primera acusación ante el Santo Oficio y primera suspensión. En 1910 es rehabilitado." },
  { year: "1921", text: "Segunda suspensión, que dura dieciséis años. En ella empieza a meditar y comentar la Escritura." },
  { year: "1930", text: "Comienza a publicarse su comentario a la Sagrada Escritura, con el seudónimo Dain Cohenel." },
  { year: "1937", text: "Rehabilitación definitiva: vuelve a ejercer plenamente su sacerdocio." },
  { year: "1940", text: "Su comentario entra en el Índice «hasta que se corrija». Él se somete con humildad." },
  { year: "1970", text: "Muere en Nápoles el 19 de noviembre, tras años de parálisis." },
  { year: "2021", text: "La archidiócesis de Nápoles da los primeros pasos de su causa de beatificación." },
];

// Lo que nos une a Don Dolindo.
const razones = [
  { title: "Una fe que era un gozo.", text: "Sufrió mucho y nunca desconfió de la bondad de Dios. Amó el sufrimiento y se abandonó en sus manos: «Jesús, ocúpate tú»." },
  { title: "La pasión por formar a otros.", text: "Fundó la Obra de Dios y un apostolado de la prensa para llevar la Palabra a todos. Es lo mismo que buscamos en Providebit." },
  { title: "Los carismas del Espíritu.", text: "Vivió con sencillez los dones del Espíritu Santo. Estaba convencido de que el Señor actuaba a través de su sacerdocio, no para hacer de él alguien extraordinario, sino para mostrar lo que puede un sacerdote pobre que se deja conducir. Nos une a él nuestra cercanía a la Renovación Carismática." },
  { title: "Una paz que sigue llegando.", text: "Miles de personas rezan su acto de abandono en todo el mundo y siguen acudiendo a su tumba. Queremos que también se le conozca en español." },
];

export default function DonDolindo() {
  return (
    <main>
      <PageHeader
        title="Los cuatro Evangelios, comentados por Don Dolindo."
        text={`La primera obra de la Editorial Providebit. Necesitamos ${euros(meta.necesario)} para que esta edición salga a la luz.`}
        aside={<Meta titulo={titulo} {...meta} className="pageHeaderMeta" />}
        variant={existsSync(join(process.cwd(), "public/images/napoles.jpg")) ? "napoles" : "noche"}
      />

      {/* Su vida */}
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
            <p className="lead">Dolindo Ruotolo nació en Nápoles en 1882, el quinto de once hermanos. Su padre le puso ese nombre por la Virgen Dolorosa, y el dolor lo acompañó desde niño.</p>
            <p>En casa faltaban la comida, la ropa y el calzado, y el padre, severo hasta la crueldad, castigaba a sus hijos con dureza. Dolindo no se volvió contra Dios: en 1905 fue ordenado sacerdote.</p>
            <p>Después llegaron las acusaciones. Pasó casi veinte años suspendido, examinado una y otra vez, sin salir nunca de la Iglesia. «Me siento como sumergido en la Pasión de Jesús… ¡Pero yo perdono y bendigo!», escribió entonces.</p>
            <p>Murió en Nápoles el 19 de noviembre de 1970, tras años de parálisis. Su tumba, en la iglesia de San Giuseppe dei Vecchi, sigue recibiendo a quienes buscan en él la paz que dio a tantas almas.</p>
          </div>
        </div>
      </section>

      {/* Su historia, por fechas */}
      <section className="section historia">
        <h2>Una vida probada, una fe que no se rompió.</h2>
        <ol className="historiaLista">
          {historia.map((h) => (
            <li key={h.year}>
              <span className="historiaYear">{h.year}</span>
              <p>{h.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* La obra y la edición crítica */}
      <section className="section etapa intro obra">
        <Sello name="palabra" tilt={-5} className="etapaSello" />
        <div className="introGrid">
          <div className="obraHead">
            <h2>Un comentario discutido, que merece una edición cuidada.</h2>
            <blockquote className="obraCita">«Mil oraciones no valen lo que un solo acto de abandono confiado: recordadlo bien.»<cite>Acto de abandono</cite></blockquote>
          </div>
          <div className="introText">
            <p className="lead">Su comentario a toda la Sagrada Escritura, «Psicología, comentario, meditación», nació de unas meditaciones sobre el Génesis que sus oyentes copiaban a mano. Llegó a ocupar treinta y tres volúmenes.</p>
            <p>No es un estudio académico, sino una lectura orante, escrita para que cualquiera pudiera meditar la Palabra y dejarse transformar por ella.</p>
            <p>También fue muy discutido. En 1940 el Santo Oficio lo incluyó en el Índice de libros prohibidos «hasta que se corrija», y Don Dolindo lo aceptó con obediencia: el decreto deja constancia de que «se sometió humildemente». El Índice dejó de tener valor jurídico en 1966.</p>
            <p>Por eso queremos una edición crítica en condiciones: el texto fiel, bien traducido y acompañado de notas que lo sitúen en su tiempo y a la luz de lo que hoy enseña la Iglesia sobre la Escritura.</p>
          </div>
        </div>
      </section>

      {/* Por qué lo hacemos */}
      <section className="section mission porque">
        <div className="porqueHead">
          <h2>Por qué nos llama Don Dolindo.</h2>
          <p>Con varios amigos ya difundimos su <a href="#novena">novena del abandono</a>. Ahora queremos ir más allá y dar a conocer a este sacerdote que tanta paz dio a las almas.</p>
        </div>
        <div className="missionGrid">
          {razones.map((r) => (
            <article key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
        <p className="porqueCierre">Queremos publicar su obra en español, empezando por su comentario a los cuatro Evangelios.</p>
      </section>

      {/* La novena del abandono */}
      <section className="section etapa novena" id="novena">
        <Sello name="espiritu" tilt={5} className="etapaSello" />
        <div className="novenaGrid">
          <a className="novenaTriptico" href="/descargas/novena-del-abandono.pdf" download>
            <img src="/images/novena-portada.jpg" alt="Portada del tríptico «Novena del abandono»: Jesús con un cordero en brazos y la jaculatoria «¡Oh Jesús, me abandono en ti, ocúpate tú!»." width="667" height="1414" loading="lazy" />
          </a>
          <div className="novenaText">
            <h2>Reza con nosotros la novena del abandono.</h2>
            <p className="lead">Es bien sencilla: medita cada día las palabras de Jesús que escribió Don Dolindo y repite durante la jornada «Oh Jesús, ocúpate tú».</p>
            <blockquote className="obraCita">«Abandonarse significa cerrar plácidamente los ojos del alma, apartar el pensamiento de la tribulación y volverse a mí para que solo yo obre.»<cite>Acto de abandono</cite></blockquote>
            <p>Hemos preparado un tríptico para imprimir en A4 apaisado, a doble cara, y doblar en tres. Puedes rezarlo solo, en familia o con tu grupo de oración, y regalarlo a quien lo necesite.</p>
            <div className="actions">
              <a className="button buttonPrimary" href="/descargas/novena-del-abandono.pdf" download>Descargar la novena (PDF) <ArrowIcon /></a>
            </div>
          </div>
        </div>
      </section>

      {/* Para saber más */}
      <section className="section lecturasSection" id="saber-mas">
        <div className="lecturasHead">
          <h2>Para conocerlo mejor.</h2>
          <p>Artículos y noticias sobre su vida, su mensaje y su causa de beatificación, publicados en medios católicos.</p>
        </div>
        <Lecturas />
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
