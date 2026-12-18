import { useId } from "react";

// Columnillas atadas, otro motivo de las fachadas Puuc: columnas cortas con dos amarres.
export default function Columnillas({ alto = 38, className = "" }) {
  const id = useId();
  const escala = alto / 38;
  return (
    <svg width="100%" height={alto} className={`block ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width={16 * escala} height={alto} patternUnits="userSpaceOnUse">
          <g transform={`scale(${escala})`}>
            <rect width="16" height="38" fill="var(--color-piedra)" />
            <rect width="16" height="5" fill="var(--color-selva-oscura)" />
            <rect x="4" y="9" width="8" height="25" fill="var(--color-ocre)" />
            <rect x="4" y="15" width="8" height="3" fill="var(--color-selva-oscura)" />
            <rect x="4" y="26" width="8" height="3" fill="var(--color-selva-oscura)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height={alto} fill={`url(#${id})`} />
    </svg>
  );
}
