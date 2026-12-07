// Cabecera oscura de las páginas interiores (contacto, junta directiva, textos legales).

type Props = { title: string; text: string };

export function PageHeader({ title, text }: Props) {
  return (
    <header className="pageHeader">
      <h1>{title}</h1>
      <p className="pageHeaderText">{text}</p>
    </header>
  );
}
