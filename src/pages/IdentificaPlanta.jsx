import { useState } from "react";
import { Link } from "react-router-dom";
import { plantas, AVISO_PLANTAS } from "../data/plantas";

function mezclar(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// Una ronda por planta: su pista, la respuesta y tres plantas más al azar.
function crearCasos() {
  return mezclar(plantas).map((planta) => ({
    pista: planta.pista,
    respuesta: planta.nombre,
    respuestaMaya: planta.maya,
    explicacion: planta.tradicion,
    opciones: mezclar([
      planta,
      ...mezclar(plantas.filter((p) => p !== planta)).slice(0, 3),
    ]),
  }));
}

export default function IdentificaPlanta() {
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

  const reiniciar = () => window.location.reload();
  const porcentaje = Math.round((puntaje / (casos_mezclados.length * 20)) * 100);

  if (terminado) {
    return (
      <div className="min-h-screen bg-[#F0FFF4] flex flex-col items-center justify-center p-10 text-center">
        <div className="bg-white rounded-[40px] shadow-2xl p-12 max-w-xl w-full relative overflow-hidden">
          <div className="absolute top-4 right-4 text-6xl opacity-10">🌿</div>
          <div className="text-8xl mb-4">{porcentaje >= 80 ? "🏆" : porcentaje >= 50 ? "👍" : "💪"}</div>
          <h2 className="text-4xl font-bold text-green-800 mb-1">¡Juego terminado!</h2>
          <p className="italic text-[#A98467] mb-6">Ts'o'ok le báaxal</p>
          <div className="bg-green-50 rounded-2xl p-4 mb-6 border border-green-200">
            <p className="text-5xl font-bold text-green-700">{puntaje} pts</p>
            <p className="text-gray-500 mt-1">{porcentaje}% correcto</p>
          </div>
          <div className="bg-[#FFF9E6] border-l-4 border-[#E9C46A] rounded-2xl p-6 text-left mb-6">
            <p className="text-lg font-bold text-[#2C5F4D] mb-2">🌿 Reflexión</p>
            <p className="text-gray-700 leading-relaxed">
              {porcentaje >= 80
                ? "¡Reconoces muy bien las plantas! Pregunta en tu casa cuáles de ellas crecen en tu solar."
                : porcentaje >= 50
                ? "¡Buen trabajo! Fíjate en la forma y el olor de las hojas: son la mejor pista."
                : "Explora primero las plantas y vuelve a jugar: ahí están todas las pistas."}
            </p>
            <p className="text-sm italic text-[#A98467] mt-3">
              Le paak'al ts'aak maya u yuum u na'atil k nool — Las plantas medicinales son la sabiduría de nuestros abuelos
            </p>
          </div>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={reiniciar} className="bg-green-700 text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition">
              Jugar de nuevo 🔄
            </button>
            <Link to="/saberes/plantas" className="bg-[#E9C46A] text-[#1E3D32] px-8 py-3 rounded-2xl font-bold hover:scale-105 transition">
              Volver
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center" style={{backgroundColor: "#9B59B6"}}>

      {/* HERO */}
      <div className="w-full bg-gradient-to-br from-[#0F6E56] to-[#1D9E75] px-6 py-8 relative overflow-hidden">
        <div className="absolute top-2 right-6 text-[80px] opacity-10">🌿</div>
        <div className="absolute bottom-2 left-6 text-[60px] opacity-10">💊</div>
        <div className="max-w-2xl mx-auto relative z-10">
          <Link to="/saberes/plantas" className="text-green-100 font-bold hover:text-white transition">← Volver</Link>
          <h1 className="text-4xl font-bold text-white mt-3 mb-1">🔍 Identifica la Planta</h1>
          <p className="italic text-green-100 mb-2">Na'at le paak'al ts'aak</p>
          <p className="text-green-50 text-sm">Lee la pista y adivina de qué planta se trata.</p>
          <p role="note" className="mt-4 bg-white/15 rounded-2xl px-4 py-3 text-white text-sm font-semibold">⚠️ {AVISO_PLANTAS}</p>
        </div>
      </div>

      {/* STATS */}
      <div className="sticky top-0 z-50 w-full bg-[#0F6E56] px-6 py-3 shadow-lg">
        <div className="max-w-2xl mx-auto flex gap-4 justify-between items-center">
          <div className="bg-white/20 rounded-2xl px-4 py-2 text-white font-bold">⭐ {puntaje} pts</div>
          <div className="flex-1">
            <div className="w-full bg-white/20 rounded-full h-3">
              <div className="bg-[#E9C46A] h-3 rounded-full transition-all duration-500"
                style={{ width: `${(actual / casos_mezclados.length) * 100}%` }} />
            </div>
          </div>
          <div className="bg-white/20 rounded-2xl px-4 py-2 text-white font-bold">
            {actual + 1}/{casos_mezclados.length}
          </div>
        </div>
      </div>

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
    </div>
  );
}