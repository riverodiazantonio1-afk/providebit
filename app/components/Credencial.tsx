import { Sello } from "./Sello";
import type { EmblemName } from "./Emblem";

// La credencial del peregrino: cinco etapas selladas y una casilla libre, la del visitante.
const stamps: { name: EmblemName; tilt: number }[] = [
  { name: "zarza", tilt: -8 },
  { name: "palabra", tilt: 5 },
  { name: "amor", tilt: -3 },
  { name: "espiritu", tilt: 7 },
  { name: "esperanza", tilt: -6 },
];

type Props = { href: string; className?: string };

export function Credencial({ href, className }: Props) {
  return (
    <div className={className ? `credencial ${className}` : "credencial"}>
      <p className="credencialHead">
        <span>Credencial</span>
        <span>«Dios proveerá» · Gn 22,8</span>
      </p>
      <ul className="credencialGrid">
        {stamps.map((s) => (
          <li key={s.name}><Sello name={s.name} tilt={s.tilt} /></li>
        ))}
        <li>
          <a className="credencialFree" href={href}>
            <span>Tu sello</span>
            <small>Haz posible un proyecto</small>
          </a>
        </li>
      </ul>
    </div>
  );
}
