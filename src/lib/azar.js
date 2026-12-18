// Devuelve una copia del arreglo en orden aleatorio (Fisher-Yates).
// `sort(() => Math.random() - 0.5)` no reparte al azar de forma pareja.
export function barajar(arr) {
  const copia = [...arr];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}
