import { useState } from "react";
import { barajar } from "../lib/azar";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";

const tema = temas.lengua;

const preguntas = [
  {
    pregunta: "¿Cómo se dice 'agua' en maya?",
    maya: "Bix u k'aaba' 'agua' ti' maaya?",
    opciones: ["Ja'", "K'in", "Lu'um", "Iik'"],
    correcta: 0,
    emoji: "💧",
  },
  {
    pregunta: "¿Qué significa 'Balam' en español?",
    maya: "Ba'ax u k'aaba' 'Balam' ti' español?",
    opciones: ["Águila", "Jaguar", "Serpiente", "Venado"],
    correcta: 1,
    emoji: "🐆",
  },
  {
    pregunta: "¿Cómo se dice 'sol' en maya?",
    maya: "Bix u k'aaba' 'sol' ti' maaya?",
    opciones: ["Uj", "K'in", "Iik'", "K'áak'"],
    correcta: 1,
    emoji: "☀️",
  },
  {
    pregunta: "¿Qué significa 'Ja'' en español?",
    maya: "Ba'ax u k'aaba' 'Ja'' ti' español?",
    opciones: ["Fuego", "Tierra", "Agua", "Viento"],
    correcta: 2,
    emoji: "💧",
  },
  {
    pregunta: "¿Cómo se dice 'maíz' en maya?",
    maya: "Bix u k'aaba' 'maíz' ti' maaya?",
    opciones: ["Iib", "Ixi'im", "K'uum", "Iik"],
    correcta: 1,
    emoji: "🌽",
  },
  {
    pregunta: "¿Qué significa 'Pepen' en español?",
    maya: "Ba'ax u k'aaba' 'Pepen' ti' español?",
    opciones: ["Pájaro", "Tortuga", "Mariposa", "Pez"],
    correcta: 2,
    emoji: "🦋",
  },
  {
    pregunta: "¿Cómo se dice 'luna' en maya?",
    maya: "Bix u k'aaba' 'luna' ti' maaya?",
    opciones: ["K'in", "Uj", "Lu'um", "Lol"],
    correcta: 1,
    emoji: "🌙",
  },
  {
    pregunta: "¿Qué significa 'Kaab' en español?",
    maya: "Ba'ax u k'aaba' 'Kaab' ti' español?",
    opciones: ["Maíz", "Agua", "Miel", "Fuego"],
    correcta: 2,
    emoji: "🍯",
  },
  {
    pregunta: "¿Cómo se dice 'jaguar' en maya?",
    maya: "Bix u k'aaba' 'jaguar' ti' maaya?",
    opciones: ["Keh", "Aak", "Balam", "Kan"],
    correcta: 2,
    emoji: "🐆",
  },
  {
    pregunta: "¿Qué significa 'Lol' en español?",
    maya: "Ba'ax u k'aaba' 'Lol' ti' español?",
    opciones: ["Árbol", "Flor", "Tierra", "Viento"],
    correcta: 1,
    emoji: "🌺",
  },
  {
    pregunta: "¿Cómo se dice 'tortilla' en maya?",
    maya: "Bix u k'aaba' 'tortilla' ti' maaya?",
    opciones: ["Hanal", "Waaj", "Bak'", "Iib"],
    correcta: 1,
    emoji: "🫓",
  },
  {
    pregunta: "¿Qué significa 'Che'' en español?",
    maya: "Ba'ax u k'aaba' 'Che'' ti' español?",
    opciones: ["Flor", "Agua", "Árbol", "Fuego"],
    correcta: 2,
    emoji: "🌳",
  },
];

function TriviaMaya({ reiniciar }) {
  const [preguntasMezcladas] = useState(() => barajar(preguntas));
  const [actual, setActual] = useState(0);
  const [puntaje, setPuntaje] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [terminado, setTerminado] = useState(false);

  const pregunta = preguntasMezcladas[actual];

  const responder = (index) => {
    if (seleccion !== null) return;
    setSeleccion(index);
    if (index === pregunta.correcta) setPuntaje(p => p + 10);
    setTimeout(() => {
      setSeleccion(null);
      if (actual + 1 >= preguntasMezcladas.length) setTerminado(true);
      else setActual(a => a + 1);
    }, 1200);
  };

  const porcentaje = Math.round((puntaje / (preguntasMezcladas.length * 10)) * 100);

  if (terminado) {
    return (
      <PantallaFinal
        juego="trivia-maya"
        tema={tema}
        titulo="¡Trivia terminada!"
        maya="Ts'o'ok le trivia maaya"
        puntos={puntaje}
        porcentaje={porcentaje}
        reflexion={(p) =>
          p >= 80
            ? "¡Eres un experto en lengua maya! Cada palabra que aprendes ayuda a mantener viva esta lengua milenaria."
            : p >= 50
            ? "¡Buen trabajo! La lengua maya tiene miles de palabras hermosas. ¡Sigue aprendiendo!"
            : "¡No te rindas! Aprender una lengua toma tiempo. ¡Practica con Aprende Palabras primero!"
        }
        reflexionMaya="Le maaya t'aan ku kuxtal yéetel to'one'ex — La lengua maya vive con nosotros"
        onReiniciar={reiniciar}
        enlaces={[{ to: "/lengua-maya/palabras", texto: "Aprende Palabras" }, { to: "/lengua-maya", texto: "Volver" }]}
      />
    );
  }

  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/lengua-maya" titulo="Trivia Maya" maya="Trivia Maaya" />
      <Marcador tema={tema} puntos={puntaje} avance={actual / preguntasMezcladas.length} contador={`${actual + 1}/${preguntasMezcladas.length}`} />

      <div className="p-6 flex flex-col items-center w-full max-w-2xl">

        {/* Pregunta */}
        <div className="bg-white rounded-2xl border-2 border-hilo p-8 mb-6 w-full text-center">
          <div className="text-7xl mb-4">{pregunta.emoji}</div>
          <p className="text-xs text-tinta mb-1">{actual + 1} / {preguntasMezcladas.length}</p>
          <h2 className="text-2xl font-bold text-hilo mb-1">{pregunta.pregunta}</h2>
          <p className="italic text-caoba text-sm">{pregunta.maya}</p>
        </div>

        {/* Opciones */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {pregunta.opciones.map((opcion, index) => (
            <button
              key={index}
              onClick={() => responder(index)}
              className={`p-5 rounded-2xl font-bold text-lg border-2 transition duration-200
                ${seleccion === null
                  ? "bg-white border-hilo/40 hover:border-hilo hover:bg-(--hilo)/5"
                  : index === pregunta.correcta
                    ? "bg-green-100 border-green-500 text-green-800"
                    : seleccion === index
                      ? "bg-red-100 border-red-400 text-red-700"
                      : "bg-piedra-clara border-hilo/20 opacity-50"}
              `}
            >
              {opcion}
            </button>
          ))}
        </div>

        {seleccion !== null && (
          <p className={`mt-4 text-xl font-bold ${seleccion === pregunta.correcta ? "text-green-600" : "text-red-500"}`}>
            {seleccion === pregunta.correcta
              ? "✅ ¡Correcto! — Jach ma'alob!"
              : `❌ Era: ${pregunta.opciones[pregunta.correcta]} — Ma' leti'`}
          </p>
        )}
      </div>
    </main>
  );
}

export default conReinicio(TriviaMaya);
