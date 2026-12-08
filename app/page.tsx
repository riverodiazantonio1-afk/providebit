import { existsSync } from "node:fs";
import { join } from "node:path";
import { ProjectCard, type Project } from "./components/ProjectCard";
import { SectionHeading } from "./components/SectionHeading";
import { ArrowIcon } from "./components/icons";
import { Emblem, type EmblemName } from "./components/Emblem";
import { Sello } from "./components/Sello";
import { Credencial } from "./components/Credencial";
import { Meta } from "./components/Meta";
import { site } from "./lib/site";
import { progreso } from "./lib/campanas";

const dolindo = progreso("don-dolindo");

// Fondo de la campaña: Nápoles en tiempos de Don Dolindo (foto de archivo, dominio público).
const napoles = existsSync(join(process.cwd(), "public/images/napoles.jpg"));

const projects: Project[] = [
  {
    title: "Padres Católicos",
    sello: "amor",
    selloTilt: -8,
    description: "Contenidos, formación y experiencias para que los padres cultiven un hogar cristiano y una vida interior unida a Jesús.",
    image: "/images/padres.jpg",
    link: { href: "https://padrescatolicos.substack.com", label: "Leer Padres Católicos", platform: "substack" },
  },
  {
    title: "Te receto un Santo",
    sello: "espiritu",
    selloTilt: 6,
    description: "Una iniciativa para acercar la vida de los santos de una manera cercana, actual y esperanzadora.",
    image: "/images/sociedad.jpg",
    link: { href: "https://terecetounsanto.com/", label: "Visitar Te receto un Santo", platform: "web" },
  },
  {
    title: "Bajo tu manto",
    sello: "articulos",
    selloTilt: -5,
    description: "Objetos de piedad y devoción que acercan la fe a lo cotidiano y ayudan a compartirla con otros.",
    image: "/images/bajo-tu-manto.jpg",
    imagePosition: "center 42%",
  },
  {
    title: "Editorial Providebit",
    sello: "contenidos",
    selloTilt: 7,
    description: "Edición de obras que alimentan una vida cristiana profunda, comenzando por el comentario de Don Dolindo Ruotolo a los cuatro Evangelios.",
    image: "/images/lectura-formacion.jpg",
    link: { href: "/don-dolindo/", label: "Ver la campaña", platform: "campana" },
  },
];

const principles: { title: string; text: string; emblem: EmblemName }[] = [
  { title: "La civilización del amor", text: "Cristo ha venido a traer al mundo la paz y el amor verdaderos.", emblem: "amor" },
  { title: "La transmisión del Evangelio", text: "La fe recibida se comparte: es lo único que puede sanar el mundo.", emblem: "palabra" },
  { title: "El poder del Espíritu Santo", text: "Él capacita y sostiene a quienes están llamados a servir.", emblem: "espiritu" },
  { title: "Capacitar a los agentes pastorales", text: "Padres, sacerdotes, laicos y consagrados llamados a formar a otros.", emblem: "servicio" },
  { title: "Todo lo bueno nos pertenece", text: "Rescatamos lo bueno de todo esfuerzo humano y lo traemos hacia Cristo.", emblem: "esperanza" },
];

const ways: { title: string; text: string; emblem: EmblemName }[] = [
  { title: "Contenidos", text: "Para conocer y meditar la Palabra de Dios.", emblem: "contenidos" },
  { title: "Formaciones", text: "Para vivir la propia vocación con mayor hondura.", emblem: "formaciones" },
  { title: "Artículos religiosos", text: "Signos sencillos que acerquen a Dios a la vida cotidiana.", emblem: "articulos" },
  { title: "Conferencias y eventos", text: "Encuentros que reúnan, formen y envíen.", emblem: "conferencias" },
];


export default function Home() {
  return (
    <main>
      {/* Portada */}
      <header className="hero">
        <div className="heroContent">
          <h1>Asociación Cultural Providebit</h1>
          <p className="heroText">Damos sostén a proyectos apostólicos que ayudan a conocer la Palabra de Dios, ponerla por obra y transmitir su amor a los demás.</p>
          <div className="actions">
            <a className="button buttonLight" href="#hacer-posible">Hacer una donación</a>
            <a className="button buttonGhost" href="#proyectos">Ver los proyectos</a>
          </div>
          <p className="heroNote">Asociación cultural sin ánimo de lucro, legalmente constituida en Navarra.</p>
        </div>
        <Credencial href="#hacer-posible" className="heroCredencial" />
      </header>

      {/* Campaña prioritaria: la primera edición de la Editorial */}
      <section className={napoles ? "section etapa campana campana--napoles" : "section etapa campana"} id="don-dolindo">
        <Sello name="contenidos" tilt={-5} className="etapaSello" />
        <figure className="artwork campanaArtwork">
          <img src="/images/don-dolindo.jpg" alt="Retrato de Don Dolindo Ruotolo, con sotana, gafas redondas y las manos juntas." width="832" height="1088" />
          <figcaption>«Jesús, ocúpate tú.» <cite>Don Dolindo Ruotolo</cite></figcaption>
        </figure>
        <div className="campanaText">
          <h2>Los cuatro Evangelios, comentados por Don Dolindo.</h2>
          <p className="lead">Es la primera obra de la Editorial Providebit y nuestro proyecto prioritario este curso.</p>
          <p>Don Dolindo Ruotolo, sacerdote de Nápoles, comentó la Sagrada Escritura página a página para que cualquiera pudiera meditarla. Queremos empezar por su comentario a los cuatro Evangelios.</p>
          <Meta titulo="los Evangelios de Don Dolindo" {...dolindo} className="campanaMeta" />
          <a className="campanaMore" href="/don-dolindo/">Conocer el proyecto <ArrowIcon /></a>
        </div>
      </section>

      {/* Proyectos */}
      <section className="section etapa projects" id="proyectos">
        <Sello name="zarza" tilt={-6} className="etapaSello" />
        <SectionHeading
          title="Proyectos apostólicos en desarrollo."
          text="Cuatro iniciativas que queremos sacar adelante durante el curso 2026–2027."
        />
        <div className="projectGrid">
          {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
        </div>
        <p className="projectNote">Bajo tu manto está promovido por uno de los socios de la asociación. Providebit lo acompaña respetando su identidad y su propósito propio.</p>
        <div className="projectsCta">
          <p>Si quieres ayudar a que alguno de estos proyectos dé su primer paso, puedes hacer una aportación.</p>
          <a className="button buttonPrimary" href="#hacer-posible">Hacer una donación <ArrowIcon /></a>
        </div>
      </section>

      {/* La asociación */}
      <section className="section etapa intro" id="asociacion">
        <Sello name="palabra" tilt={5} className="etapaSello" />
        <div className="introGrid">
          <div className="introHead">
            <h2>Conocer la Palabra, confiar en ella y ponerla por obra.</h2>
            <figure className="artwork introArtwork">
              <img src="/images/dios-proveera.jpg" alt="Abraham, anciano, sube al monte con el brazo sobre el hombro de Isaac, que carga la leña; al fondo, el carnero." width="832" height="1088" />
              <figcaption>«Dios proveerá el cordero para el holocausto, hijo mío.» <cite>(Gn 22,8)</cite></figcaption>
            </figure>
          </div>
          <div className="introText">
            <p className="lead">Providebit acoge y respalda iniciativas que ayudan a conocer a Dios, amarle y vivir de acuerdo con su Palabra.</p>
            <p>Abraham confió en el Señor, obedeció a su palabra y la puso por obra. Fue padre de innumerables naciones y sigue siendo nuestro padre en la fe, extendida hoy por los cinco continentes.</p>
            <p>Creemos que el fruto pastoral verdadero nace de ese mismo camino: escuchar a Dios, conocer su Palabra, recibir de Él la fuerza y obrar en consecuencia. No buscamos ser atractivos por nosotros mismos ni perseguimos un fin económico; queremos transmitir el amor de Dios a las gentes.</p>
            <div className="quoteVessel">
              <img src="/emblemas/vasija.svg" alt="" width="120" height="160" />
              <blockquote>«Llevamos este tesoro en vasijas de barro, para que se vea que un poder tan extraordinario viene de Dios y no de nosotros.»<cite>(2 Co 4,7)</cite></blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Principios */}
      <section className="section etapa principles">
        <div className="principlesIntro">
          <h2>Una fe que toma forma en la cultura.</h2>
          <p>Queremos dar a otras personas oportunidades reales para conocer la tradición espiritual cristiana, al Dios Amor y todo lo que alimenta la fe.</p>
        </div>
        <ol className="principleGrid">
          {principles.map((principle, i) => (
            <li key={principle.title}>
              <Sello name={principle.emblem} tilt={[-6, 4, -3, 7, -5][i]} />
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Misión y visión */}
      <section className="section etapa mission">
        <Sello name="estrella" tilt={-4} className="etapaSello" />
        {/* La noche de Abraham: «Mira al cielo y cuenta las estrellas» */}
        <div className="missionSky">
          <figure className="artwork missionArtwork">
            <img src="/images/abraham-noche.jpg" alt="Abraham, de pie junto a su tienda, mira el cielo estrellado." width="752" height="1012" />
          </figure>
          <blockquote>«Mira al cielo y cuenta las estrellas, si puedes contarlas. Así será tu descendencia.»<cite>(Gn 15,5)</cite></blockquote>
        </div>
        <div className="missionGrid">
          <article>
            <h2><span>Misión:</span> formar y acompañar</h2>
            <p>A padres de familia, sacerdotes, laicos y consagrados para que vivan su vocación con mayor hondura y, a su vez, formen a otros.</p>
          </article>
          <article>
            <h2><span>Visión:</span> ser fieles a la promesa</h2>
            <p>La transformación pertenece al Señor de la historia. Nuestra parte es obedecer a su Palabra, servir con fidelidad y confiar en que Él proveerá lo necesario.</p>
          </article>
        </div>
      </section>

      {/* La Sagrada Familia */}
      <section className="section etapa jose">
        <Sello name="servicio" tilt={6} className="etapaSello" />
        <div>
          <h2>La Sagrada Familia: una obediencia que cambió el mundo.</h2>
          <p className="joseLead">La gran obra de la salvación creció en Nazaret, en el silencio fiel de Jesús, María y José. También las vocaciones pequeñas, vividas con obediencia y formación, pueden dar fruto mucho más allá de lo visible.</p>
          <div className="joseGrid">
            <article>
              <h3>Servicio sin protagonismo</h3>
              <p>Como san José, queremos poner nuestros talentos al servicio de una obra que no lleva nuestro nombre.</p>
            </article>
            <article>
              <h3>Fidelidad confiada</h3>
              <p>Sin gustar al mundo ni buscar resultados inmediatos: escuchando al Señor y dejando que Él transforme los corazones.</p>
            </article>
          </div>
        </div>
        <figure className="joseArtwork">
          <img src="/images/san-jose-providebit.png" alt="La Sagrada Familia: san José, la Virgen María y el Niño Jesús" />
          <figcaption>Ite ad Ioseph</figcaption>
        </figure>
      </section>

      {/* Formas de servir */}
      <section className="section etapa services">
        <figure className="artwork servicesArtwork">
          <img src="/images/sembrador.jpg" alt="Un sembrador esparce la semilla en un campo arado; en la esquina, espigas maduras." width="832" height="1088" />
          <figcaption>«Salió el sembrador a sembrar.» <cite>(Mt 13,3)</cite></figcaption>
        </figure>
        <div className="servicesBody">
        <SectionHeading
          title="Una misma misión, obras diversas."
          text="Los proyectos pueden adoptar formas distintas, pero todos buscan dar a conocer a Dios y ayudar a poner su Palabra por obra."
        />
        <ul className="wayList">
          {ways.map((way) => (
            <li key={way.title}>
              <Emblem name={way.emblem} className="wayEmblem" />
              <h3>{way.title}</h3>
              <p>{way.text}</p>
            </li>
          ))}
        </ul>
        </div>
      </section>

      {/* Donaciones */}
      <section className="section support" id="hacer-posible">
        <div className="supportHead">
          <h2>Haz posible estos proyectos.</h2>
          <Credencial href={site.donationUrl} className="supportCredencial" />
        </div>
        <div className="supportContent">
          <p className="supportLead">Si alguna de estas iniciativas resuena en tu corazón, tu aportación puede ayudar a que dé su primer paso.</p>
          <p>También puedes contactar con nosotros para ofrecer tiempo, conocimientos, contactos o cualquier otro tipo de ayuda. Estamos aquí para escucharte.</p>
          <div className="actions">
            <a className="button buttonLight" href={site.donationUrl}>Quiero donar <ArrowIcon /></a>
            <a className="button buttonGhost" href="/contacto">Contactar</a>
          </div>
          <p className="supportNote">Actualmente, las aportaciones a Providebit no dan derecho a deducción fiscal.</p>
        </div>
      </section>
    </main>
  );
}
