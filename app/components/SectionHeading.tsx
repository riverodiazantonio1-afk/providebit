// Encabezado de sección (componente EncabezadoWeb): título a la izquierda, texto breve a la derecha.

type Props = { title: string; text: string };

export function SectionHeading({ title, text }: Props) {
  return (
    <div className="sectionHeading">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
