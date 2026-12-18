import { useId } from "react";

// Friso de piedra al estilo Puuc (Uxmal, Kabah, Labná, cerca de Oxkutzcab):
// grecas escalonadas (xicalcoliuhqui) en café caoba alternadas con celosías en X.
// Se dibuja en una cuadrícula de 204 x 120 y se repite a todo el ancho.

// Media greca: espiral arriba a la izquierda y escalones abajo. La otra mitad es la misma girada 180°.
const MEDIA = [
  "xxxxxxx.....",
  "x.....x.....",
  "x.xxx.x.....",
  "x.x.x.x.....",
  "x.x...x.....",
  "x.xxxxx.....",
  "x...........",
  "xx..........",
  "xxxx........",
  "xxxxxx......",
  "xxxxxxxx....",
  "xxxxxxxxxx..",
];
const GIRADA = MEDIA.map((fila) => [...fila].reverse().join("")).reverse();
const CELDA = 5;

// Celdas [x, y] de dos grecas completas, una junto a otra, empezando en (4, 15).
const GRECA = [0, 1].flatMap((n) =>
  [
    [MEDIA, 0],
    [GIRADA, 6],
  ].flatMap(([dibujo, fila0]) =>
    dibujo.flatMap((fila, j) =>
      [...fila].flatMap((c, i) => (c === "x" ? [[4 + (n * 12 + i) * CELDA, 15 + (fila0 + j) * CELDA]] : []))
    )
  )
);
const DIAGONALES = Array.from({ length: 20 }, (_, k) => -100 + k * 14);

export default function Friso({ alto = 120, className = "" }) {
  const id = useId();
  const escala = alto / 120;
  return (
    <svg width="100%" height={alto} className={`block ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width={204 * escala} height={alto} patternUnits="userSpaceOnUse">
          <g transform={`scale(${escala})`}>
            <rect width="204" height="120" fill="var(--color-piedra)" />
            <rect width="204" height="8" fill="var(--color-selva-oscura)" />
            <rect y="112" width="204" height="8" fill="var(--color-selva-oscura)" />
            <path
              d={GRECA.map(([x, y]) => `M${x} ${y}h${CELDA}v${CELDA}h-${CELDA}z`).join("")}
              fill="var(--color-caoba)"
            />
            {/* Celosía: líneas cruzadas recortadas por un svg interior. */}
            <svg x="130" y="15" width="70" height="90">
              {DIAGONALES.map((d) => (
                <g key={d} stroke="var(--color-selva-oscura)" strokeWidth="3.5">
                  <line x1={d} y1="0" x2={d + 90} y2="90" />
                  <line x1={d + 90} y1="0" x2={d} y2="90" />
                </g>
              ))}
            </svg>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height={alto} fill={`url(#${id})`} />
    </svg>
  );
}
