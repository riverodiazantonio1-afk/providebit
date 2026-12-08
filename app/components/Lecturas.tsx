// «Para saber más»: selección de artículos sobre Don Dolindo en medios católicos.
// La lista se edita en data/lecturas-don-dolindo.json (más recientes primero).
import lecturas from "../../data/lecturas-don-dolindo.json";
import { ArrowIcon } from "./icons";

type Lectura = {
  url: string; medio: string; idioma: string; fecha: string | null; titulo: string; resumen: string;
  /** Imagen local en public/images/lecturas/ (destacada del artículo o propia). */
  imagen: string;
};

const idiomas: Record<string, string> = { es: "", it: "En italiano", en: "En inglés" };
const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${iso}T12:00:00`));

export function Lecturas() {
  const items = [...(lecturas as Lectura[])].sort((a, b) => (b.fecha ?? "").localeCompare(a.fecha ?? ""));
  return (
    <ul className="lecturas">
      {items.map((l) => (
        <li key={l.url}>
          <a className="lecturaImagen" href={l.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
            <img src={l.imagen} alt="" width="640" height="360" loading="lazy" />
          </a>
          <p className="lecturaMeta">
            <span>{l.medio}</span>
            {l.fecha && <time dateTime={l.fecha}>{fecha(l.fecha)}</time>}
            {idiomas[l.idioma] && <span className="lecturaIdioma">{idiomas[l.idioma]}</span>}
          </p>
          <h3>
            <a href={l.url} target="_blank" rel="noopener noreferrer" lang={l.idioma}>{l.titulo} <ArrowIcon /></a>
          </h3>
          <p>{l.resumen}</p>
        </li>
      ))}
    </ul>
  );
}
