// Vocabulario maya compartido por Aprende Palabras, el memorama y el menú de lectura.
// Ninguna palabra está validada todavía por una persona hablante de maya:
// ver docs/revision-maya.md antes de dar por buena una traducción.

export const categorias = [
  {
    nombre: "Naturaleza",
    maya: "K'áax",
    emoji: "🌿",
    palabras: [
      { es: "Agua", maya: "Ja'", emoji: "💧", pronunciacion: "Ja" },
      { es: "Árbol", maya: "Che'", emoji: "🌳", pronunciacion: "Che" },
      { es: "Sol", maya: "K'in", emoji: "☀️", pronunciacion: "K-in" },
      { es: "Luna", maya: "Uj", emoji: "🌙", pronunciacion: "Uj" },
      { es: "Tierra", maya: "Lu'um", emoji: "🌍", pronunciacion: "Lu-um" },
      { es: "Flor", maya: "Lol", emoji: "🌺", pronunciacion: "Lol" },
      { es: "Viento", maya: "Iik'", emoji: "💨" },
      { es: "Fuego", maya: "K'áak'", emoji: "🔥" },
      { es: "Cenote", maya: "Ts'ono'ot", emoji: "🌊", pronunciacion: "Ts-o-no-ot" },
      { es: "Selva", maya: "K'áax", emoji: "🌴", pronunciacion: "K-aax" },
    ],
  },
  {
    nombre: "Animales",
    maya: "Ba'alche'ob",
    emoji: "🐆",
    palabras: [
      { es: "Jaguar", maya: "Balam", emoji: "🐆", pronunciacion: "Ba-lam" },
      { es: "Pájaro", maya: "Ch'iich'", emoji: "🐦" },
      { es: "Pez", maya: "Kay", emoji: "🐟", pronunciacion: "Kay" },
      { es: "Serpiente", maya: "Kan", emoji: "🐍" },
      { es: "Tortuga", maya: "Aak", emoji: "🐢" },
      { es: "Mariposa", maya: "Pepen", emoji: "🦋" },
      { es: "Perro", maya: "Pek'", emoji: "🐕" },
      { es: "Venado", maya: "Keh", emoji: "🦌" },
    ],
  },
  {
    nombre: "Familia",
    maya: "Láak'o'ob",
    emoji: "👨‍👩‍👧",
    palabras: [
      { es: "Mamá", maya: "Naah", emoji: "👩" },
      { es: "Papá", maya: "Taata", emoji: "👨" },
      { es: "Abuelo", maya: "Nool", emoji: "👴" },
      { es: "Abuela", maya: "Chiich", emoji: "👵" },
      { es: "Hijo", maya: "Paal", emoji: "👦" },
      { es: "Hermano", maya: "Suku'un", emoji: "👦" },
      { es: "Amigo", maya: "Láak'", emoji: "🤝" },
      { es: "Niño", maya: "Paal", emoji: "🧒" },
    ],
  },
  {
    nombre: "Comida",
    maya: "Hanal",
    emoji: "🌽",
    palabras: [
      { es: "Maíz", maya: "Ixi'im", emoji: "🌽", pronunciacion: "I-xi-im" },
      { es: "Tortilla", maya: "Waaj", emoji: "🫓" },
      { es: "Frijol", maya: "Iib", emoji: "🫘" },
      { es: "Chile", maya: "Iik", emoji: "🌶️" },
      { es: "Miel", maya: "Kaab", emoji: "🍯" },
      { es: "Agua", maya: "Ja'", emoji: "💧", pronunciacion: "Ja" },
      { es: "Calabaza", maya: "K'uum", emoji: "🎃" },
      { es: "Carne", maya: "Bak'", emoji: "🥩" },
    ],
  },
];

// Palabras que no pertenecen a ninguna categoría de Aprende Palabras.
const sueltas = [
  { es: "Bienvenido", maya: "Ka'aten", emoji: "👋", pronunciacion: "Ka-a-ten" },
];

const porEspanol = new Map();
for (const p of [...categorias.flatMap((c) => c.palabras), ...sueltas]) {
  if (!porEspanol.has(p.es)) porEspanol.set(p.es, p);
}

// Devuelve las palabras pedidas, en el mismo orden, a partir de su nombre en español.
export function palabras(...nombres) {
  return nombres.map((es) => {
    const p = porEspanol.get(es);
    if (!p) throw new Error(`"${es}" no está en src/data/vocabulario.js`);
    return p;
  });
}
