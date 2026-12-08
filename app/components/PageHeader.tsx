// Cabecera oscura de las páginas interiores (contacto, junta directiva, textos legales):
// la noche de Abraham de la portada, con el sello de la etapa o la credencial a la derecha.
import { Sello } from "./Sello";
import type { EmblemName } from "./Emblem";

type Props = {
  title: string;
  text: string;
  sello?: EmblemName;
  aside?: React.ReactNode;
  /** Algo más bajo el texto (p. ej. los sellos de los evangelistas). */
  children?: React.ReactNode;
  /** "noche": fondo de noche liso, sin la foto de Abraham. */
  variant?: "noche";
};

export function PageHeader({ title, text, sello, aside, children, variant }: Props) {
  return (
    <header className={variant ? `pageHeader pageHeader--${variant}` : "pageHeader"}>
      <div className="pageHeaderMain">
        <h1>{title}</h1>
        <p className="pageHeaderText">{text}</p>
        {children}
      </div>
      {aside ?? (sello && <Sello name={sello} tilt={-6} className="pageHeaderSello" />)}
    </header>
  );
}
