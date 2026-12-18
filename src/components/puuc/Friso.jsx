import { useId } from "react";

// Friso de piedra al estilo Puuc (Uxmal, Kabah, Labná, cerca de Oxkutzcab):
// grecas escalonadas (xicalcoliuhqui) en café caoba alternadas con rombos tejidos.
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
// Cuadritos ocre en los huecos de cada greca (arriba a la derecha y abajo a la izquierda).
const CUADRITOS = [0, 1].flatMap((n) => [
  [4 + (n * 12 + 9) * CELDA, 15 + 1 * CELDA],
  [4 + (n * 12 + 2) * CELDA, 15 + 16 * CELDA],
]);

// Rombo tejido de 13 x 17 celdas: centro ocre, aro caoba, aro de piedra, banda turquesa
// y un fondo en damero, como los rombos del bordado y de los frisos.
const ROMBO = [];
for (let j = 0; j < 17; j++) {
  for (let i = 0; i < 13; i++) {
    const d = Math.abs(i - 6) + Math.abs(j - 8);
    const color =
      d <= 1 ? "var(--color-ocre)"
      : d === 2 ? "var(--color-caoba)"
      : d === 3 ? null
      : d <= 5 ? "var(--color-turquesa-maya)"
      : d === 6 ? null
      : (i + j) % 2 === 0 ? "var(--color-turquesa-maya)" : null;
    if (color) ROMBO.push([133 + i * CELDA, 18 + j * CELDA, color]);
  }
}

export default function Friso({ alto = 120, className = "" }) {
  const id = useId();
  const escala = alto / 120;
  return (
    <svg width="100%" height={alto} className={`block ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width={204 * escala} height={alto} patternUnits="userSpaceOnUse">
          <g transform={`scale(${escala})`}>
            <rect width="204" height="120" fill="var(--color-piedra)" />
            <rect width="204" height="5" fill="var(--color-selva-oscura)" />
            <rect y="5" width="204" height="4" fill="var(--color-turquesa-maya)" />
            <rect y="111" width="204" height="4" fill="var(--color-turquesa-maya)" />
            <rect y="115" width="204" height="5" fill="var(--color-selva-oscura)" />
            <path
              d={GRECA.map(([x, y]) => `M${x} ${y}h${CELDA}v${CELDA}h-${CELDA}z`).join("")}
              fill="var(--color-caoba)"
            />
            <path
              d={CUADRITOS.map(([x, y]) => `M${x} ${y}h${CELDA}v${CELDA}h-${CELDA}z`).join("")}
              fill="var(--color-ocre)"
            />
            {ROMBO.map(([x, y, color]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={CELDA} height={CELDA} fill={color} />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height={alto} fill={`url(#${id})`} />
    </svg>
  );
}
