import { Emblem, type EmblemName } from "./Emblem";

// Sello de la credencial: doble aro dorado con el emblema dentro, estampado con un leve giro.
type Props = { name: EmblemName; tilt?: number; className?: string };

export function Sello({ name, tilt = 0, className }: Props) {
  const style = { "--tilt": `${tilt}deg` } as React.CSSProperties;
  return (
    <span className={`sello sello--${name}${className ? ` ${className}` : ""}`} style={style} aria-hidden="true">
      <Emblem name={name} />
    </span>
  );
}
