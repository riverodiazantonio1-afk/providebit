// Cabecera oscura de las páginas interiores (contacto, junta directiva, textos legales).
// La etiqueta no va encima del titular: se muestra debajo, como dato de la página.

type Props = { label: string; title: string; text: string };

export function PageHeader({ label, title, text }: Props) {
  return (
    <header className="pageHeader">
      <div className="container pageHeaderInner">
        <h1>{title}</h1>
        <p className="pageHeaderText">{text}</p>
        <p className="pageHeaderMeta">{label}</p>
      </div>
    </header>
  );
}
