import { useState } from "react";
import { barajar } from "../lib/azar";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";
import { plantas, AVISO_PLANTAS } from "../data/plantas";

const tema = temas.plantas;

// Una ronda por planta: su pista, la respuesta y tres plantas más al azar.
function crearCasos() {
  return barajar(plantas).map((planta) => ({
    pista: planta.pista,
    respuesta: planta.nombre,
    respuestaMaya: planta.maya,
    explicacion: planta.tradicion,
    opciones: barajar([
      planta,
      ...barajar(plantas.filter((p) => p !== planta)).slice(0, 3),
    ]),
  }));
}

function IdentificaPlanta({ reiniciar }) {
  const [casos_mezclados] = useState(crearCasos);
  const [actual, setActual] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [puntaje, setPuntaje] = useState(0);
  const [terminado, setTerminado] = useState(false);

  const caso = casos_mezclados[actual];

  const responder = (opcion) => {
    if (seleccion) return;
    setSeleccion(opcion);
    if (opcion === caso.respuesta) setPuntaje(p => p + 20);
    setTimeout(() => {
      setSeleccion(null);
      if (actual + 1 >= casos_mezclados.length) setTerminado(true);
      else setActual(a => a + 1);
    }, 2000);
  };

  const porcentaje = Math.round((puntaje / (casos_mezclados.length * 20)) * 100);

  if (terminado) {
    return (
      <PantallaFinal
        tema={tema}
        titulo="¡Juego terminado!"
        maya="Ts'o'ok le báaxal"
        puntos={puntaje}
        porcentaje={porcentaje}
        icono="🌿"
        reflexion={(p) =>
          p >= 80
            ? "¡Reconoces muy bien las plantas! Pregunta en tu casa cuáles de ellas crecen en tu solar."
            : p >= 50
            ? "¡Buen trabajo! Fíjate en la forma y el olor de las hojas: son la mejor pista."
            : "Explora primero las plantas y vuelve a jugar: ahí están todas las pistas."
        }
        reflexionMaya="Le paak'al ts'aak maya u yuum u na'atil k nool — Las plantas medicinales son la sabiduría de nuestros abuelos"
        onReiniciar={reiniciar}
        enlaces={[{ to: "/saberes/plantas/explora", texto: "Explorar plantas 📖" }, { to: "/saberes/plantas", texto: "Volver" }]}
      />
    );
  }

  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/saberes/plantas" titulo="🔍 Identifica la Planta" maya="Na'at le paak'al ts'aak">
        <p className="text-green-50 text-sm">Lee la pista y adivina de qué planta se trata.</p>
        <p role="note" className="mt-4 bg-white/15 rounded-2xl px-4 py-3 text-white text-sm font-semibold">⚠️ {AVISO_PLANTAS}</p>
      </Encabezado>
      <Marcador tema={tema} puntos={puntaje} avance={actual / casos_mezclados.length} contador={`${actual + 1}/${casos_mezclados.length}`} />

      <div className="p-6 flex flex-col items-center w-full max-w-2xl">

        {/* Caso */}
        <div className="bg-white rounded-[35px] shadow-2xl p-8 mb-6 w-full text-center">
          <div className="text-7xl mb-4">🔍</div>
          <p className="text-xl font-bold text-gray-800 mb-2">"{caso.pista}"</p>

          {seleccion && (
            <div className={`mt-4 p-4 rounded-2xl ${seleccion === caso.respuesta ? "bg-green-50 border-2 border-green-400" : "bg-red-50 border-2 border-red-400"}`}>
              <p className={`font-bold text-lg ${seleccion === caso.respuesta ? "text-green-700" : "text-red-600"}`}>
                {seleccion === caso.respuesta ? "✅ ¡Correcto! — Jach ma'alob!" : `❌ Era: ${caso.respuesta} / ${caso.respuestaMaya}`}
              </p>
              <p className="text-gray-600 text-sm mt-2">{caso.explicacion}</p>
            </div>
          )}
        </div>

        {/* Instrucción */}
        <p className="text-white font-bold mb-5 text-center text-lg">¿Qué planta es?</p>

        {/* Opciones */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {caso.opciones.map((opcion, i) => (
            <button
              key={i}
              onClick={() => responder(opcion.nombre)}
              className={`p-5 rounded-2xl font-bold border-2 transition duration-200 text-center
                ${seleccion === null
                  ? "bg-white border-green-200 hover:bg-green-50 hover:scale-105"
                  : opcion.nombre === caso.respuesta
                    ? "bg-green-100 border-green-500 text-green-800"
                    : seleccion === opcion.nombre
                      ? "bg-red-100 border-red-400 text-red-700"
                      : "bg-gray-50 border-gray-200 opacity-50"}
              `}
            >
              <div className="text-4xl mb-2">{opcion.emoji}</div>
              <p className="text-sm font-bold text-gray-800">{opcion.nombre}</p>
              <p className="text-xs italic text-[#A98467]">{opcion.maya}</p>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

export default conReinicio(IdentificaPlanta);
