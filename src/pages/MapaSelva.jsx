import { useState, useMemo } from "react";
import { barajar } from "../lib/azar";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";

const tema = temas.selva;

const arboles = [
  { es: "Ceiba",       maya: "Yaxche'",  emoji: "🌲", dato: "Árbol sagrado de los mayas" },
  { es: "Mangle",      maya: "Pok'che'", emoji: "🌿", dato: "Crece en las costas" },
  { es: "Chicozapote", maya: "Ya'",      emoji: "🍂", dato: "De él viene el chicle" },
  { es: "Ramón",       maya: "Ojoche",   emoji: "🌱", dato: "Sus semillas se comen como maíz" },
  { es: "Ciricote",    maya: "Kopté",    emoji: "🪵", dato: "Madera muy resistente" },
  { es: "Jabín",       maya: "Jabín",    emoji: "🌸", dato: "Florece en temporada seca" },
  { es: "Chaka",       maya: "Chaak",    emoji: "🌳", dato: "Su corteza se usa como medicina" },
  { es: "Tzalam",      maya: "Ts'alam",  emoji: "🌴", dato: "Madera usada en construcción maya" },
];

function MapaSelva({ reiniciar }) {
  const [fase, setFase] = useState("aprender"); // aprender | jugar | terminado
  const [actual, setActual] = useState(0);
  const [letrasElegidas, setLetrasElegidas] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [puntaje, setPuntaje] = useState(0);
  const [arbolesJuego] = useState(() => barajar(arboles));

  const arbol = arbolesJuego[actual];

  const letrasCorrectas = arbol?.maya.split("") || [];
  const letrasDisponibles = useMemo(() => {
    if (!arbol) return [];
    const extras = "aeiouklmnpstch'".split("").filter(l => !arbol.maya.includes(l)).slice(0, 4);
    return barajar([...new Set([...arbol.maya.split(""), ...extras])]);
  }, [arbol]);

  const elegirLetra = (letra) => {
    if (feedback) return;
    const nuevas = [...letrasElegidas, letra];
    setLetrasElegidas(nuevas);

    if (nuevas.length === letrasCorrectas.length) {
      const correcto = nuevas.join("") === arbol.maya;
      setFeedback(correcto ? "correcto" : "incorrecto");
      if (correcto) setPuntaje(p => p + 20);
      setTimeout(() => {
        setFeedback(null);
        setLetrasElegidas([]);
        if (actual + 1 >= arbolesJuego.length) {
          setFase("terminado");
        } else {
          setActual(a => a + 1);
        }
      }, 1200);
    }
  };

  const borrarUltima = () => {
    if (feedback) return;
    setLetrasElegidas(prev => prev.slice(0, -1));
  };

  const porcentaje = Math.round((puntaje / (arbolesJuego.length * 20)) * 100);

  // PANTALLA APRENDER
  if (fase === "aprender") {
    return (
      <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
        <Encabezado tema={tema} volver="/game/arbol" titulo="Aprende los Árboles" maya="Ka'ansaj le che'ob maya">
          <p className="text-sm">Estudia los nombres en maya antes de jugar</p>
        </Encabezado>

        <div className="p-6 w-full max-w-3xl">
          <p className="text-center text-hilo font-bold text-lg mb-2">
            Memoriza estos árboles y sus nombres en maya
          </p>
          <p className="text-center italic text-caoba text-sm mb-8">
            Na'atik le che'ob yéetel u k'aaba' maya
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {arboles.map((a, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 text-center border-2 border-green-200">
                <div className="text-4xl mb-2">{a.emoji}</div>
                <p className="font-bold text-hilo text-sm">{a.es}</p>
                <p className="text-lg font-bold text-caoba mt-1" lang="yua">{a.maya}</p>
                <p className="text-xs text-tinta mt-1">{a.dato}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => setFase("jugar")}
            className="w-full bg-green-700 text-white py-4 rounded-2xl font-bold text-xl transition"
          >
            ¡Ya lo sé, a jugar!
          </button>
        </div>
      </main>
    );
  }

  // PANTALLA TERMINADO
  if (fase === "terminado") {
    return (
      <PantallaFinal
        juego="mapa-selva"
        tema={tema}
        titulo="¡Juego terminado!"
        maya="Ts'o'ok le báaxal"
        puntos={puntaje}
        porcentaje={porcentaje}
        reflexion={(p) =>
          p >= 80
            ? "¡Excelente! Conoces los nombres mayas de los árboles. Cada palabra maya que aprendes ayuda a mantener viva esta lengua milenaria."
            : p >= 50
            ? "¡Buen intento! Los árboles mayas tienen nombres muy especiales. ¡Sigue practicando!"
            : "¡No te rindas! Puedes repasar la lista y volver a intentarlo."
        }
        reflexionMaya="Le che'ob maya u k'aaba' ku kuxtal ich k t'aan — Los árboles mayas viven en nuestra lengua"
        onReiniciar={reiniciar}
        enlaces={[
          { to: "/game/arbol/trivia", texto: "Jugar Trivia" },
          { to: "/game/arbol", texto: "Volver" },
        ]}
      />
    );
  }

  // PANTALLA JUEGO
  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/game/arbol" titulo="Completa en Maya" maya="Ts'o'ok u k'aaba' maya" />
      <Marcador
        tema={tema}
        puntos={puntaje}
        avance={actual / arbolesJuego.length}
        contador={`${actual + 1}/${arbolesJuego.length}`}
      />

      <div className="p-6 flex flex-col items-center w-full max-w-2xl">

        {/* Tarjeta árbol */}
        <div className={`bg-white rounded-2xl p-8 mb-6 w-full text-center transition duration-300
          ${feedback === "correcto" ? "bg-green-50 border-2 border-green-400" : ""}
          ${feedback === "incorrecto" ? "bg-red-50 border-2 border-red-400" : ""}
        `}>
          <div className="text-7xl mb-4">{arbol.emoji}</div>
          <h2 className="text-3xl font-bold text-hilo mb-1">{arbol.es}</h2>
          <p className="text-tinta text-sm mb-6 italic">{arbol.dato}</p>

          {/* Espacios para letras */}
          <div className="flex gap-2 justify-center flex-wrap mb-4">
            {letrasCorrectas.map((letra, i) => (
              <div
                key={i}
                className={`w-10 h-10 border-b-4 flex items-center justify-center font-bold text-lg
                  ${letrasElegidas[i]
                    ? feedback === "correcto" ? "text-green-600 border-green-400"
                    : feedback === "incorrecto" ? "text-red-600 border-red-400"
                    : "text-green-800 border-green-600"
                    : "border-hilo/30 text-transparent"}
                `}
              >
                {letrasElegidas[i] || "_"}
              </div>
            ))}
          </div>

          {feedback && (
            <p className={`text-xl font-bold ${feedback === "correcto" ? "text-green-600" : "text-red-500"}`}>
              {feedback === "correcto"
                ? "✅ ¡Correcto! — Jach ma'alob!"
                : `❌ Era: ${arbol.maya} — Ma' leti'`}
            </p>
          )}
        </div>

        {/* Instrucción */}
        <p className="text-hilo font-bold mb-1 text-center">
          ¿Cómo se dice en maya?
        </p>
        <p className="italic text-caoba text-sm mb-5 text-center">
          Bix u k'aaba' ti' maaya?
        </p>

        {/* Letras disponibles */}
        <div className="flex flex-wrap gap-3 justify-center mb-4">
          {letrasDisponibles.map((letra, i) => (
            <button
              key={i}
              onClick={() => elegirLetra(letra)}
              disabled={!!feedback}
              className="w-12 h-12 bg-white border-2 border-hilo/40 rounded-xl font-bold text-lg hover:border-hilo transition duration-200"
            >
              {letra}
            </button>
          ))}
        </div>

        {/* Borrar */}
        {letrasElegidas.length > 0 && !feedback && (
          <button
            onClick={borrarUltima}
            className="bg-red-100 text-red-700 px-6 py-2 rounded-2xl font-bold transition"
          >
            ⬅️ Borrar última
          </button>
        )}

        {/* Ver lista */}
        <button
          onClick={() => setFase("aprender")}
          className="mt-4 text-green-700 text-sm font-medium hover:underline"
        >
          Ver lista de árboles
        </button>
      </div>
    </main>
  );
}

export default conReinicio(MapaSelva);
