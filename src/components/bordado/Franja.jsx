import { useId } from "react";
import { puntada, FLOR, HOJA, ANCHO, ALTO, FLORES, VERDE } from "./puntadas";

// Flores y hojas alternadas: [{ celdas, color, x }] para `n` motivos.
const motivos = (n, flores) =>
  Array.from({ length: n }, (_, k) => ({
    celdas: k % 2 ? HOJA : FLOR,
    color: k % 2 ? VERDE : flores[(k / 2) % flores.length],
    x: k * ANCHO,
  }));

// Franja bordada de flores y hojas, como la orilla de un hipil.
// Normalmente se repite a todo el ancho con un <pattern>.
// Con `animada`, dibuja `n` motivos y los borda puntada por puntada (pantalla final).
export default function Franja({ flores = FLORES, alto = 28, animada = false, n = 9, className = "" }) {
  const id = useId();

  if (animada) {
    const puntadas = motivos(n, flores).flatMap((m) => m.celdas.map(([i, j]) => ({ d: puntada(i + m.x, j), color: m.color })));
    return (
      <svg viewBox={`0 0 ${n * ANCHO - 1} ${ALTO}`} className={`w-full block ${className}`} aria-hidden="true">
        {puntadas.map((p, k) => (
          <path
            key={k}
            d={p.d}
            stroke={p.color}
            strokeWidth="0.26"
            strokeLinecap="round"
            className="puntada"
            style={{ animationDelay: `${k * 12}ms` }}
          />
        ))}
      </svg>
    );
  }

  const celda = alto / ALTO;
  const unidad = motivos(flores.length * 2, flores);
  return (
    <svg width="100%" height={alto} className={`block ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width={unidad.length * ANCHO * celda} height={alto} patternUnits="userSpaceOnUse">
          <g transform={`scale(${celda})`} strokeWidth="0.26" strokeLinecap="round" fill="none">
            {unidad.map((m) => (
              <path key={m.x} d={m.celdas.map(([i, j]) => puntada(i + m.x, j)).join("")} stroke={m.color} />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height={alto} fill={`url(#${id})`} />
    </svg>
  );
}
