// Lee una palabra en voz alta con la voz del navegador.
// Es una voz en español: no pronuncia bien el saltillo (') ni las vocales largas del maya.
export function pronunciar(texto) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = "es-MX";
  u.rate = 0.7;
  window.speechSynthesis.speak(u);
}
