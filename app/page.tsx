import { ProjectCard, type Project } from "./components/ProjectCard";
import { site } from "./lib/site";

const projects: Project[] = [
  {
    title: "Padres Católicos",
    description: "Contenidos, formación y experiencias para que los padres cultiven un hogar cristiano y una vida interior unida a Jesús.",
    image: "/images/padres.jpg",
    link: { href: "https://padrescatolicos.substack.com", label: "Leer Padres Católicos", platform: "substack" },
  },
  {
    title: "Te receto un Santo",
    description: "Una iniciativa para acercar la vida de los santos de una manera cercana, actual y esperanzadora.",
    image: "/images/sociedad.jpg",
    link: { href: "https://terecetounsanto.com/", label: "Visitar Te receto un Santo", platform: "web" },
  },
  {
    title: "Bajo tu manto",
    description: "Objetos de piedad y devoción que acercan la fe a lo cotidiano y ayudan a compartirla con otros.",
    image: "/images/bajo-tu-manto.jpg",
    imagePosition: "center 42%",
  },
  {
    title: "Editorial Providebit",
    description: "Edición de obras que alimentan una vida cristiana profunda, comenzando por Don Dolindo Ruotolo.",
    image: "/images/lectura-formacion.jpg",
  },
];

const principles = [
  { title: "La civilización del amor", text: "Cristo ha venido a traer al mundo la paz y el amor verdaderos.", mark: "Amor" },
  { title: "La transmisión del Evangelio", text: "La fe recibida se comparte: es lo único que puede sanar el mundo.", mark: "Palabra" },
  { title: "El poder del Espíritu Santo", text: "Él capacita y sostiene a quienes están llamados a servir.", mark: "Espíritu" },
  { title: "Capacitar a los agentes pastorales", text: "Padres, sacerdotes, laicos y consagrados llamados a formar a otros.", mark: "Servicio" },
  { title: "Todo lo bueno nos pertenece", text: "Rescatamos lo bueno de todo esfuerzo humano y lo traemos hacia Cristo.", mark: "Esperanza" },
];

const ways = [
  { title: "Contenidos", text: "Para conocer y meditar la Palabra de Dios." },
  { title: "Formaciones", text: "Para vivir la propia vocación con mayor hondura." },
  { title: "Artículos religiosos", text: "Signos sencillos que acerquen a Dios a la vida cotidiana." },
  { title: "Conferencias y eventos", text: "Encuentros que reúnan, formen y envíen." },
];

export default function Home() {
  return (
    <main className="home">
      {/* Portada: la foto a sangre y el titular apoyado en la base */}
      <header className="hero">
        <img className="heroImage" src="/images/cielo-estrellado.jpg" alt="" />
        <div className="container heroInner">
          <h1>Asociación Cultural Providebit</h1>
          <p className="heroText">Damos sostén a proyectos apostólicos que ayudan a conocer la Palabra de Dios, ponerla por obra y transmitir su amor a los demás.</p>
          <div className="actions">
            <a className="button buttonPrimary" href="#hacer-posible">Hacer una donación</a>
            <a className="button buttonGhost" href="/contacto">Contactar</a>
          </div>
          <p className="heroMeta">Asociación cultural sin ánimo de lucro, legalmente constituida en Navarra.</p>
        </div>
        <a className="scrollCue" href="#proyectos">Ver los proyectos</a>
      </header>

      {/* Proyectos */}
      <section className="block projects" id="proyectos">
        <div className="container">
          <div className="headSplit">
            <h2>Proyectos apostólicos en desarrollo.</h2>
            <p>Cuatro iniciativas que queremos sacar adelante durante el curso 2026–2027.</p>
          </div>
          <div className="projectGrid">
            {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
          </div>
          <div className="projectsFoot">
            <p className="projectsCtaText">Si quieres ayudar a que alguno de estos proyectos dé su primer paso, puedes hacer una aportación.</p>
            <a className="button buttonPrimary" href="#hacer-posible">Hacer una donación</a>
            <p className="projectNote">Bajo tu manto está promovido por uno de los socios de la asociación. Providebit lo acompaña respetando su identidad y su propósito propio.</p>
          </div>
        </div>
      </section>

      {/* La promesa que da nombre a la asociación */}
      <section className="promise" id="asociacion" aria-label="Dios proveerá">
        <div className="container">
          <blockquote className="promiseQuote">
            <p>«Dios proveerá el cordero para el holocausto, hijo mío.»</p>
            <cite>(Gn 22,8)</cite>
          </blockquote>
        </div>
      </section>

      {/* La asociación */}
      <section className="block about">
        <div className="container">
          <div className="aboutSplit">
            <h2>Conocer la Palabra, confiar en ella y ponerla por obra.</h2>
            <div className="aboutText">
              <p className="lead">Providebit acoge y respalda iniciativas que ayudan a conocer a Dios, amarle y vivir de acuerdo con su Palabra.</p>
              <p>Abraham confió en el Señor, obedeció a su palabra y la puso por obra. Fue padre de innumerables naciones y sigue siendo nuestro padre en la fe, extendida hoy por los cinco continentes.</p>
              <p>Creemos que el fruto pastoral verdadero nace de ese mismo camino: escuchar a Dios, conocer su Palabra, recibir de Él la fuerza y obrar en consecuencia. No buscamos ser atractivos por nosotros mismos ni perseguimos un fin económico; queremos transmitir el amor de Dios a las gentes.</p>
            </div>
          </div>
          <div className="missionGrid">
            <article>
              <h3>Misión: formar y acompañar</h3>
              <p>A padres de familia, sacerdotes, laicos y consagrados para que vivan su vocación con mayor hondura y, a su vez, formen a otros.</p>
            </article>
            <article>
              <h3>Visión: ser fieles a la promesa</h3>
              <p>La transformación pertenece al Señor de la historia. Nuestra parte es obedecer a su Palabra, servir con fidelidad y confiar en que Él proveerá lo necesario.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Principios */}
      <section className="block principles">
        <div className="container">
          <div className="headSplit">
            <h2>Una fe que toma forma en la cultura.</h2>
            <p>Queremos dar a otras personas oportunidades reales para conocer la tradición espiritual cristiana, al Dios Amor y todo lo que alimenta la fe.</p>
          </div>
          <ol className="principleList">
            {principles.map((principle) => (
              <li className="principle" key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
                <span className="principleMark" aria-hidden="true">{principle.mark}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* La Sagrada Familia */}
      <section className="block jose">
        <div className="container joseSplit">
          <figure className="joseArtwork">
            <img src="/images/san-jose-providebit.png" alt="La Sagrada Familia: san José, la Virgen María y el Niño Jesús" />
            <figcaption>Ite ad Ioseph</figcaption>
          </figure>
          <div className="joseText">
            <h2>La Sagrada Familia: una obediencia que cambió el mundo.</h2>
            <p className="lead">La gran obra de la salvación creció en Nazaret, en el silencio fiel de Jesús, María y José. También las vocaciones pequeñas, vividas con obediencia y formación, pueden dar fruto mucho más allá de lo visible.</p>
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
            <blockquote className="joseQuote">
              <p>«Llevamos este tesoro en vasijas de barro, para que se vea que un poder tan extraordinario viene de Dios y no de nosotros.»</p>
              <cite>(2 Co 4,7)</cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Formas de servir */}
      <section className="block services">
        <div className="container">
          <div className="headSplit">
            <h2>Una misma misión, obras diversas.</h2>
            <p>Los proyectos pueden adoptar formas distintas, pero todos buscan dar a conocer a Dios y ayudar a poner su Palabra por obra.</p>
          </div>
          <ol className="serviceList">
            {ways.map((way) => (
              <li className="service" key={way.title}>
                <h3>{way.title}</h3>
                <p>{way.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Donaciones */}
      <section className="support" id="hacer-posible">
        <div className="container supportSplit">
          <h2>Haz posible estos proyectos.</h2>
          <div className="supportContent">
            <p className="lead">Si alguna de estas iniciativas resuena en tu corazón, tu aportación puede ayudar a que dé su primer paso.</p>
            <p>También puedes contactar con nosotros para ofrecer tiempo, conocimientos, contactos o cualquier otro tipo de ayuda. Estamos aquí para escucharte.</p>
            <div className="actions">
              <a className="button buttonLight" href={site.donationUrl}>Quiero donar</a>
              <a className="button buttonGhost" href="/contacto">Contactar</a>
            </div>
            <p className="supportNote">Actualmente, las aportaciones a Providebit no dan derecho a deducción fiscal.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
