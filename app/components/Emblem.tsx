// Emblemas de la marca (public/emblemas): siluetas en el estilo de la zarza del logo.
// Se pintan con CSS mask, así toman el color del texto que las rodea (oro sobre papel, oro claro sobre noche).

export type EmblemName =
  | "amor" | "palabra" | "espiritu" | "servicio" | "esperanza"
  | "contenidos" | "formaciones" | "articulos" | "conferencias" | "zarza" | "estrella"
  | "mateo" | "marcos" | "lucas" | "juan";

type Props = { name: EmblemName; className?: string };

export function Emblem({ name, className }: Props) {
  const style = { "--emblem": `url(/emblemas/${name}.svg)` } as React.CSSProperties;
  return <span className={className ? `emblem ${className}` : "emblem"} style={style} aria-hidden="true" />;
}
