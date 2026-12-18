// Juegos que terminan con puntaje y se guardan en el progreso.
// El id es la clave en Firestore: no cambiarlo, o se pierde lo que ya jugaron los niños.
// Aprende Palabras y Explora las Plantas son para explorar y no cuentan aquí.
export const juegos = [
  { id: "clasifica-basura", nombre: "Clasifica la Basura", ruta: "/game/reciclaje", motivo: "greca", tema: "tema-ambiente" },
  { id: "salva-cenote", nombre: "Salva el Cenote", ruta: "/game/cenote/arrastra", motivo: "gota", tema: "tema-cenote" },
  { id: "memorama-cenote", nombre: "Memorama del Cenote", ruta: "/game/cenote/memorama", motivo: "rombo", tema: "tema-cenote" },
  { id: "mapa-selva", nombre: "Mapa de la Selva", ruta: "/game/arbol/mapa", motivo: "estrella", tema: "tema-selva" },
  { id: "trivia-selva", nombre: "Trivia de la Selva", ruta: "/game/arbol/trivia", motivo: "arbol", tema: "tema-selva" },
  { id: "adivina-planta", nombre: "Adivina la Planta", ruta: "/game/milpa/adivina", motivo: "hoja", tema: "tema-milpa" },
  { id: "construye-milpa", nombre: "Construye tu Milpa", ruta: "/game/milpa/construye", motivo: "maiz", tema: "tema-milpa" },
  { id: "trivia-maya", nombre: "Trivia Maya", ruta: "/lengua-maya/trivia", motivo: "estrella", tema: "tema-lengua" },
  { id: "identifica-planta", nombre: "Identifica la Planta", ruta: "/saberes/plantas/identifica", motivo: "flor", tema: "tema-plantas" },
];
