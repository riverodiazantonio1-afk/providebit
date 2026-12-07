// Encabezado de sección: titular en siete columnas y frase de apoyo alineada a su base.
// `label` se conserva por compatibilidad, pero ya no se muestra como antetítulo.

type Props = { label: string; title: string; text: string };

export function SectionHeading({ title, text }: Props) {
  return (
    <div className="headSplit">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
