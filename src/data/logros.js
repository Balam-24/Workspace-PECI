// Logros por sección. `cumple` recibe el progreso del niño: { [idJuego]: { veces, mejorPorcentaje, ... } }.
// Los nombres van solo en español hasta que un hablante los traduzca (ver docs/revision-maya.md).
const jugado = (p, id) => (p[id]?.veces ?? 0) > 0;
const alMenos = (p, id, porcentaje) => (p[id]?.mejorPorcentaje ?? 0) >= porcentaje;

export const logros = [
  {
    id: "guardian-cenote",
    nombre: "Guardián del cenote",
    descripcion: "Termina los dos juegos del cenote.",
    motivo: "gota",
    tema: "tema-cenote",
    cumple: (p) => jugado(p, "salva-cenote") && jugado(p, "memorama-cenote"),
  },
  {
    id: "cuidador-selva",
    nombre: "Cuidador de la selva",
    descripcion: "Termina el mapa y la trivia de la selva.",
    motivo: "arbol",
    tema: "tema-selva",
    cumple: (p) => jugado(p, "mapa-selva") && jugado(p, "trivia-selva"),
  },
  {
    id: "milpero",
    nombre: "Milpero",
    descripcion: "Termina los dos juegos de la milpa.",
    motivo: "maiz",
    tema: "tema-milpa",
    cumple: (p) => jugado(p, "adivina-planta") && jugado(p, "construye-milpa"),
  },
  {
    id: "amigo-planeta",
    nombre: "Amigo del planeta",
    descripcion: "Saca 80% o más en Clasifica la Basura.",
    motivo: "greca",
    tema: "tema-ambiente",
    cumple: (p) => alMenos(p, "clasifica-basura", 80),
  },
  {
    id: "conocedor-plantas",
    nombre: "Conocedor de plantas",
    descripcion: "Saca 80% o más en Identifica la Planta.",
    motivo: "flor",
    tema: "tema-plantas",
    cumple: (p) => alMenos(p, "identifica-planta", 80),
  },
  {
    id: "aprendiz-maya",
    nombre: "Aprendiz de maya",
    descripcion: "Saca 80% o más en la Trivia Maya.",
    motivo: "estrella",
    tema: "tema-lengua",
    cumple: (p) => alMenos(p, "trivia-maya", 80),
  },
];
