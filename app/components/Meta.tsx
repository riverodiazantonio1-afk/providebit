// Tarjeta de una campaña: lo recaudado, la barra hacia la meta y el botón para donar.
import { euros, type Progreso } from "../lib/campanas";
import { ArrowIcon } from "./icons";

type Props = Progreso & { titulo: string; className?: string };

export function Meta({ titulo, necesario, objetivo, recaudado, donaciones, porcentaje, enlace, className }: Props) {
  return (
    <div className={className ? `meta ${className}` : "meta"}>
      <p className="metaLabel">Recaudado</p>
      <p className="metaAmount">
        {euros(recaudado)} <span>de {euros(objetivo)}</span>
      </p>
      <div
        className="metaBar"
        role="progressbar"
        aria-label={`Recaudado para ${titulo}`}
        aria-valuemin={0}
        aria-valuemax={objetivo}
        aria-valuenow={recaudado}
        aria-valuetext={`${euros(recaudado)} de ${euros(objetivo)}`}
      >
        <span style={{ width: `${porcentaje}%` }} />
      </div>
      <p className="metaStats">
        <span>{porcentaje} % de la meta</span>
        {donaciones > 0 && <span>{donaciones} {donaciones === 1 ? "donación" : "donaciones"}</span>}
      </p>
      <p className="metaNote">{euros(necesario)} para la edición + {euros(objetivo - necesario)} de comisiones de Stripe</p>
      <a className="button buttonPrimary metaButton" href={enlace}>Donar a este proyecto <ArrowIcon /></a>
    </div>
  );
}
