// Una puntada de cruz (una "X") en la celda (i, j) de una cuadrícula de 1 x 1.
export const puntada = (i, j) =>
  `M${i + 0.2} ${j + 0.2}L${i + 0.8} ${j + 0.8}M${i + 0.8} ${j + 0.2}L${i + 0.2} ${j + 0.8}`;

// Convierte un dibujo hecho con "x" y "." en una lista de celdas [i, j].
export const celdas = (filas) =>
  filas.flatMap((fila, j) => [...fila].flatMap((c, i) => (c === "x" ? [[i, j]] : [])));

// Flor y hoja de la franja, como en la orilla de un hipil: 7 filas, 8 columnas cada una
// (la última columna queda vacía como separación).
export const FLOR = celdas(["..x.x..", ".xx.xx.", "x..x..x", ".xxxxx.", "x..x..x", ".xx.xx.", "..x.x.."]);
export const HOJA = celdas([".......", "...x...", "..xxx..", ".x.x.x.", "...x...", "...x...", "......."]);
export const ANCHO = 8;
export const ALTO = 7;

// Colores de las flores (los de los murales mayas); las hojas van en verde jade.
export const FLORES = ["var(--color-caoba)", "var(--color-azul-maya)", "var(--color-ocre)"];
export const VERDE = "var(--color-jade)";
