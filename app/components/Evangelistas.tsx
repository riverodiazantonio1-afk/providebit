// Los cuatro evangelistas (tetramorfos) como cuatro sellos de la credencial:
// el signo de la campaña de los Evangelios de Don Dolindo.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Sello } from "./Sello";
import type { EmblemName } from "./Emblem";

const evangelistas: { name: EmblemName; label: string; tilt: number }[] = [
  { name: "mateo", label: "Mateo", tilt: -6 },
  { name: "marcos", label: "Marcos", tilt: 4 },
  { name: "lucas", label: "Lucas", tilt: -3 },
  { name: "juan", label: "Juan", tilt: 6 },
];

// Mientras no estén los emblemas del tetramorfos, el libro con pluma.
const existe = (name: string) => existsSync(join(process.cwd(), "public/emblemas", `${name}.svg`));

export function Evangelistas({ className }: { className?: string }) {
  return (
    <ul className={className ? `evangelistas ${className}` : "evangelistas"} aria-label="Los cuatro Evangelios">
      {evangelistas.map((e) => (
        <li key={e.name}>
          <Sello name={existe(e.name) ? e.name : "contenidos"} tilt={e.tilt} />
          <span>{e.label}</span>
        </li>
      ))}
    </ul>
  );
}
