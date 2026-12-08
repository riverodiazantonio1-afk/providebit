import { ArrowIcon, GlobeIcon, SubstackIcon } from "./icons";
import { Sello } from "./Sello";
import type { EmblemName } from "./Emblem";

export type Project = {
  title: string;
  description: string;
  image: string;
  /** Encuadre de la foto, si el centro no es la mejor parte (p. ej. "center 42%"). */
  imagePosition?: string;
  /** Si el proyecto ya tiene web, toda la tarjeta enlaza a ella. */
  link?: { href: string; label: string; platform: "substack" | "web" | "campana" };
  /** Sello de la credencial estampado sobre la foto. */
  sello?: EmblemName;
  selloTilt?: number;
};

/** Distintivo de la tarjeta según dónde se publique el proyecto. */
function Badge({ platform }: { platform?: "substack" | "web" | "campana" }) {
  if (platform === "campana") return <span className="badge webBadge">Campaña abierta</span>;
  if (platform === "substack") return <span className="badge substackBadge"><SubstackIcon /> En Substack</span>;
  if (platform === "web") return <span className="badge webBadge"><GlobeIcon /> Sitio web</span>;
  return <span className="badge pill">En desarrollo</span>;
}

export function ProjectCard({ title, description, image, imagePosition, link, sello, selloTilt }: Project) {
  return (
    <article className={link ? "project projectLinked" : "project"}>
      <div className="projectImage">
        <img src={image} alt="" style={{ objectPosition: imagePosition }} />
        {sello && <Sello name={sello} tilt={selloTilt} className="projectSello" />}
      </div>

      <div className="projectBody">
        <Badge platform={link?.platform} />

        {/* En las tarjetas con enlace, el enlace del título cubre toda la tarjeta (ver CSS). */}
        <h3>{link ? <a href={link.href} {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{title}</a> : title}</h3>
        <p>{description}</p>

        {link && <span className="projectMore">{link.label} <ArrowIcon /></span>}
      </div>
    </article>
  );
}
