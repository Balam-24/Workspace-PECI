// Contenido de las páginas de menú (secciones y grupos de juegos).
// Todas se dibujan con src/components/PaginaMenu.jsx.

const SABIAS_QUE = { titulo: "¿Sabías que...?", maya: "Ba'ax a wojel wáaj..." };
const ELIGE_JUEGO = { texto: "Elige tu juego", maya: "Ko'ox báaxal — ¡Vamos a jugar!" };

export const menus = {
  ambiente: {
    tema: "ambiente",
    volver: "/",
    etiqueta: "Protege nuestra tierra",
    titulo: "Juegos del Medio Ambiente",
    maya: "U Kúuchil Lu'um",
    descripcion: "La naturaleza es un regalo sagrado. Aprende jugando cómo podemos protegerla cada día.",
    elige: { texto: "Elige tu aventura", maya: "Ko'ox báaxal — ¡Vamos a jugar!" },
    juegos: [
      {
        motivo: "greca",
        titulo: "Clasifica la Basura",
        maya: "Ts'o'ok u páajtal le basura",
        descripcion: "Aprender a separar la basura ayuda a reducir la contaminación y protege los animales y plantas de nuestra región maya.",
        descripcionMaya: "U kanik u jatsik le sojolo' ku yáantik u xu'ulul le contaminación yéetel ku kanáantik le ba'alche'obo' yéetel le paak'alo'ob yaan te' k región mayao'.",
        ruta: "/game/reciclaje",
      },
      {
        motivo: "gota",
        titulo: "Salva el Cenote",
        maya: "Taakpajal le ts'ono'ot",
        descripcion: "Los cenotes son sagrados para la cultura maya y son la principal fuente de agua dulce en la península de Yucatán. ¡Debemos cuidarlos!",
        descripcionMaya: "Le cenote'obo' kili'ichtak ti' u miatsil maaya'ob yéetel leti'ob u noj kúuchil u ts'aik ja' ch'ujuk tu petenil Yucatán. ¡K'a'abéet k kanáantiko'ob!",
        ruta: "/game/cenote",
      },
      {
        motivo: "arbol",
        titulo: "Planta un Árbol",
        maya: "Pak' che'",
        descripcion: "Los árboles purifican el aire, dan refugio a los animales y son parte esencial de la selva maya que ha existido por miles de años.",
        descripcionMaya: "Le che'obo' ku limpiartik le iik'o', ku ts'áaiko'ob kúuchil ti' ba'alche'ob, yéetel leti'obe' jump'éel nu'ukulil k'a'abéet ti' le k'áaxo'ob maya'ob ts'o'ok u yantal ichil u milesil ja'abo'ob.",
        ruta: "/game/arbol",
      },
    ],
    dato: {
      titulo: "¡Cada acción cuenta!",
      maya: "Jump'éel meyaj ku yáantik le lu'um",
      texto: "Pequeñas acciones como reciclar, cuidar el agua y plantar árboles hacen una gran diferencia para nuestra tierra maya.",
    },
  },

  lengua: {
    tema: "lengua",
    volver: "/",
    etiqueta: "Aprende la Lengua Maya",
    titulo: "Juegos de Lengua Maya",
    maya: "Báaxal Maayat'aan",
    descripcion: "Aprende palabras y expresiones mayas mientras juegas y te diviertes.",
    descripcionMaya: "Ka'ansaj u t'aan maya yéetel báaxal — Ko'ox kanik!",
    elige: ELIGE_JUEGO,
    // Ilustraciones del encabezado y hojas de selva a los lados (public/juegos/).
    decoracion: {
      heroe: "/juegos/lengua-heroe.webp",
      heroeIzquierda: "/juegos/lengua-heroe-izq.webp",
      ladoIzquierdo: "/juegos/selva-lado-izq.webp",
      ladoDerecho: "/juegos/selva-lado-der.webp",
    },
    juegos: [
      {
        motivo: "rombo",
        imagen: "/juegos/lengua-memorama.webp",
        titulo: "Memorama Maya",
        maya: "Memorama Maaya",
        descripcion: "Encuentra los pares de palabras en español y en maya.",
        descripcionMaya: "Kaxtik u pares u k'aaba' español yéetel maya",
        ruta: "/game/cenote/memorama",
      },
      {
        motivo: "flor",
        imagen: "/juegos/lengua-palabras.webp",
        titulo: "Aprende Palabras",
        maya: "Ka'ansaj u k'aaba'",
        descripcion: "Aprende vocabulario maya de forma divertida.",
        descripcionMaya: "Ka'ansaj u t'aan maya yéetel báaxal",
        ruta: "/lengua-maya/palabras",
      },
      {
        motivo: "estrella",
        imagen: "/juegos/lengua-trivia.webp",
        titulo: "Trivia Maya",
        maya: "Trivia Maaya",
        descripcion: "Pon a prueba tus conocimientos sobre la cultura maya.",
        descripcionMaya: "Kaxtik ba'ax a wojel yéetel u miatsil maya",
        ruta: "/lengua-maya/trivia",
      },
    ],
    dato: {
      ...SABIAS_QUE,
      texto: "El maya yucateco es hablado por más de 800,000 personas en México. ¡Es una de las lenguas indígenas más vivas del país!",
      textoMaya: "Le maaya t'aan ku t'anik yaan 800,000 máak tu México — Jump'éel u mas kuxan t'aan",
    },
  },

  saberes: {
    tema: "milpa",
    volver: "/",
    etiqueta: "Saberes Ancestrales",
    titulo: "Saberes Ancestrales",
    maya: "Nukuch K'aaba'",
    descripcion: "Explora los conocimientos que los mayas han transmitido de generación en generación.",
    descripcionMaya: "Ka'ansaj le na'atil maaya'ob ku bisik tu pach u ja'abil",
    elige: { texto: "¿Qué quieres explorar?", maya: "Ba'ax a k'áat a kanik? — ¿Qué quieres aprender?" },
    boton: "Explorar",
    juegos: [
      {
        motivo: "maiz",
        titulo: "La Milpa Maya",
        maya: "Le Kool Maya",
        descripcion: "Aprende sobre el sistema de cultivo más importante de la cultura maya con juegos interactivos.",
        descripcionMaya: "Ka'ansaj u yuum u paak'al maaya'ob yéetel báaxal",
        ruta: "/game/milpa",
      },
      {
        motivo: "hoja",
        titulo: "Plantas Medicinales",
        maya: "Le Paak'al Ts'aak",
        descripcion: "Conoce las plantas de los solares de Yucatán y lo que las familias saben de ellas.",
        ruta: "/saberes/plantas",
      },
    ],
    dato: {
      titulo: "Sabiduría Maya",
      maya: "U na'atil maaya'ob",
      texto: "Los mayas desarrollaron conocimientos avanzados en agricultura, medicina, astronomía y arquitectura que siguen siendo relevantes hoy en día.",
    },
  },

  cenote: {
    tema: "cenote",
    volver: "/medio-ambiente",
    etiqueta: "Medio Ambiente",
    titulo: "El Cenote",
    maya: "Le ts'ono'ot",
    descripcion: "Los cenotes son sagrados para la cultura maya. ¡Apréndelos jugando!",
    descripcionMaya: "Le ts'ono'ot kili'ichtak ti' u miatsil maaya'ob — Ko'ox kanik báaxal",
    elige: ELIGE_JUEGO,
    juegos: [
      {
        motivo: "gota",
        titulo: "Salva el Cenote",
        maya: "Taakpajal le ts'ono'ot",
        descripcion: "Coloca cada acción del lado correcto para proteger el cenote.",
        ruta: "/game/cenote/arrastra",
      },
      {
        motivo: "rombo",
        titulo: "Memorama del Cenote",
        maya: "Memorama ts'ono'ot",
        descripcion: "Encuentra los pares de palabras en español y en maya.",
        descripcionMaya: "Kaxtik u pares u k'aaba' español yéetel maya",
        ruta: "/game/cenote/memorama",
      },
    ],
    dato: {
      ...SABIAS_QUE,
      texto: "Yucatán tiene más de 6,000 cenotes. Son la principal fuente de agua dulce de la península y son sagrados para la cultura maya.",
      textoMaya: "Yucatán yaan u yaan 6,000 ts'ono'ot — U noj kúuchil u ts'aik ja' ch'ujuk",
    },
  },

  arbol: {
    tema: "selva",
    volver: "/medio-ambiente",
    etiqueta: "Medio Ambiente",
    titulo: "Planta un Árbol",
    maya: "Pak' che'",
    descripcion: "Los árboles son el pulmón de la selva maya. ¡Aprende sobre ellos jugando!",
    descripcionMaya: "Le che'ob u puksi'ik'al le k'áax maya — Ko'ox kanik báaxal",
    elige: ELIGE_JUEGO,
    juegos: [
      {
        motivo: "estrella",
        titulo: "Mapa de la Selva",
        maya: "U mapa'il le k'áaxo'",
        descripcion: "Explora diferentes zonas de la selva maya y descubre qué árbol vive en cada una.",
        descripcionMaya: "Kaxtik u kúuchilo'ob le k'áax maya yéetel na'at ba'ax che' ku kaajal",
        ruta: "/game/arbol/mapa",
      },
      {
        motivo: "arbol",
        titulo: "Trivia de la Selva",
        maya: "Trivia k'áax",
        descripcion: "Responde preguntas sobre los árboles y la selva maya. ¿Cuánto sabes?",
        descripcionMaya: "Jóok'ol u tia'al le k'áax maya yéetel le che'ob — Ba'ax a wojel?",
        ruta: "/game/arbol/trivia",
      },
    ],
    dato: {
      ...SABIAS_QUE,
      texto: "La selva maya cubre más de 3 millones de hectáreas y es hogar de más de 3,000 especies de plantas. ¡Es uno de los ecosistemas más ricos del mundo!",
      textoMaya: "Le k'áax maya ku taapal yaan 3 millones de hectáreas — U kúuchil yaan 3,000 paak'al",
    },
  },

  milpa: {
    tema: "milpa",
    volver: "/saberes",
    etiqueta: "Saberes Ancestrales",
    titulo: "La Milpa Maya",
    maya: "Le Kool Maya",
    descripcion: "La milpa es el sistema de cultivo más importante de la cultura maya. ¡Aprende jugando!",
    descripcionMaya: "Le kool u yuum u paak'al maaya'ob — Ko'ox kanik báaxal",
    elige: ELIGE_JUEGO,
    juegos: [
      {
        motivo: "hoja",
        titulo: "Adivina la Planta",
        maya: "Na'at le paak'al",
        descripcion: "Te damos pistas y tú adivinas qué planta de la milpa es.",
        descripcionMaya: "K ts'aik pistas yéetel ta na'atik ba'ax paak'al lelo'",
        ruta: "/game/milpa/adivina",
      },
      {
        motivo: "maiz",
        titulo: "Construye tu Milpa",
        maya: "Pak' le kool",
        descripcion: "Coloca cada planta en su lugar dentro de la milpa.",
        ruta: "/game/milpa/construye",
      },
    ],
    dato: {
      ...SABIAS_QUE,
      texto: "La milpa maya combina maíz, frijol, calabaza y chile — las cuatro plantas sagradas que han alimentado al pueblo maya por más de 3,000 años.",
      textoMaya: "Le kool maya ku ts'aik ixi'im, iib, k'uum yéetel iik — Le paak'alo'ob kili'ichtak",
    },
  },

  plantas: {
    tema: "plantas",
    volver: "/saberes",
    etiqueta: "Saberes Ancestrales",
    titulo: "Plantas Medicinales",
    maya: "Le Paak'al Ts'aak",
    descripcion: "Conoce las plantas que crecen en los solares de Yucatán y lo que las familias saben de ellas.",
    elige: { texto: "¿Qué quieres hacer?", maya: "Ba'ax a k'áat a beetik? — ¿Qué quieres hacer?" },
    boton: "¡Vamos!",
    juegos: [
      {
        motivo: "flor",
        titulo: "Explora las Plantas",
        maya: "Kaxtik le paak'alo'ob",
        descripcion: "Toca cada planta para saber cómo es, de dónde viene y cómo la usan las familias de Yucatán.",
        ruta: "/saberes/plantas/explora",
      },
      {
        motivo: "estrella",
        titulo: "Identifica la Planta",
        maya: "Na'at le paak'al ts'aak",
        descripcion: "Lee una pista y adivina de qué planta se trata.",
        ruta: "/saberes/plantas/identifica",
      },
    ],
    dato: {
      ...SABIAS_QUE,
      texto: "En los solares de Yucatán conviven plantas nativas, como la chaya, con plantas que llegaron de otros continentes, como la ruda o la sábila.",
    },
  },
};
