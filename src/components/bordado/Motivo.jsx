import { puntada, celdas } from "./puntadas";

// Motivos de punto de cruz en una cuadrícula de 7 x 7. Reemplazan a los emojis de las tarjetas.
const MOTIVOS = {
  rombo: ["...x...", "..x.x..", ".x.x.x.", "x.xxx.x", ".x.x.x.", "..x.x..", "...x..."],
  flor: ["..x.x..", ".xx.xx.", "x..x..x", ".xxxxx.", "x..x..x", ".xx.xx.", "..x.x.."],
  gota: ["...x...", "..xxx..", ".xxxxx.", "xxxxxxx", "xxxxxxx", ".xxxxx.", "..xxx.."],
  arbol: ["..xxx..", ".xxxxx.", "xxxxxxx", ".xxxxx.", "...x...", "...x...", "..xxx.."],
  maiz: ["...x...", "..xxx..", "..x.x..", "..xxx..", "x.x.x.x", ".xxxxx.", "...x..."],
  hoja: ["....xxx", "...xx.x", "..xx.xx", ".xx.xx.", ".x.xx..", "x.xx...", "x......"],
  greca: ["xxxxxxx", "x.....x", "x.xxx.x", "x.x.x.x", "x.x...x", "x.xxxxx", "x......"],
  estrella: ["...x...", "x..x..x", ".x.x.x.", "xxx.xxx", ".x.x.x.", "x..x..x", "...x..."],
};

export default function Motivo({ nombre, color = "var(--hilo)", tamano = 56, className = "" }) {
  const d = celdas(MOTIVOS[nombre] ?? MOTIVOS.rombo).map(([i, j]) => puntada(i, j)).join("");
  return (
    <svg viewBox="0 0 7 7" width={tamano} height={tamano} className={className} aria-hidden="true">
      <path d={d} stroke={color} strokeWidth="0.26" strokeLinecap="round" fill="none" />
    </svg>
  );
}
