// Combina el resultado de una partida con lo que ya estaba guardado de ese juego.
// null significa "no aplica" (por ejemplo, un juego que no mide porcentaje).
// No incluye la fecha: la pone Firestore al guardar.
const mayor = (a, b) => (a == null ? b ?? null : b == null ? a : Math.max(a, b));

export function combinarResultado(previo = {}, { puntos = null, porcentaje = null } = {}) {
  return {
    veces: (previo.veces ?? 0) + 1,
    mejorPuntos: mayor(previo.mejorPuntos ?? null, puntos),
    mejorPorcentaje: mayor(previo.mejorPorcentaje ?? null, porcentaje),
  };
}
