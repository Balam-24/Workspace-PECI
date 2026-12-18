import { useState } from "react";

// Envuelve un juego para que "Jugar de nuevo" lo vuelva a montar desde cero
// (estado, barajado y temporizadores) sin recargar la página.
// El juego recibe la prop `reiniciar`.
export function conReinicio(Juego) {
  function JuegoConReinicio() {
    const [partida, setPartida] = useState(0);
    return <Juego key={partida} reiniciar={() => setPartida((n) => n + 1)} />;
  }
  JuegoConReinicio.displayName = `ConReinicio(${Juego.name})`;
  return JuegoConReinicio;
}
