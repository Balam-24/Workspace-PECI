import { Link } from "react-router-dom";

const emojiPorResultado = (porcentaje) =>
  porcentaje == null || porcentaje >= 80 ? "🏆" : porcentaje >= 50 ? "👍" : "💪";

// Pantalla al terminar un juego: resultado, reflexión y botones para seguir.
// `reflexion` puede ser texto o una función que recibe el porcentaje.
export default function PantallaFinal({
  tema,
  titulo,
  maya,
  puntos,
  porcentaje,
  resultado,
  reflexion,
  reflexionMaya,
  icono,
  onReiniciar,
  enlaces = [],
}) {
  const texto = typeof reflexion === "function" ? reflexion(porcentaje) : reflexion;

  return (
    <main className={`min-h-screen flex flex-col items-center justify-center p-6 md:p-10 text-center ${tema.pagina}`}>
      <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-12 max-w-xl w-full">
        <div className="text-8xl mb-4" aria-hidden="true">{emojiPorResultado(porcentaje)}</div>
        <h2 className={`text-4xl font-bold mb-1 ${tema.titulo}`}>{titulo}</h2>
        {maya && <p className="italic text-[#A98467] mb-6">{maya}</p>}

        <div className={`rounded-2xl p-4 mb-6 border ${tema.caja}`}>
          {resultado ?? <p className={`text-5xl font-bold ${tema.puntos}`}>{puntos} pts</p>}
          {porcentaje != null && (
            <>
              <p className="text-gray-500 mt-1">{porcentaje}% correcto</p>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                <div className={`h-3 rounded-full ${tema.relleno}`} style={{ width: `${porcentaje}%` }} />
              </div>
            </>
          )}
        </div>

        {texto && (
          <div className="bg-[#FFF9E6] border-l-4 border-[#E9C46A] rounded-2xl p-6 text-left mb-6">
            <p className="text-lg font-bold text-[#2C5F4D] mb-2">{icono} Reflexión</p>
            <p className="text-gray-700 leading-relaxed">{texto}</p>
            {reflexionMaya && <p className="text-sm italic text-[#A98467] mt-3">{reflexionMaya}</p>}
          </div>
        )}

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={onReiniciar}
            className={`${tema.boton} text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition shadow-lg`}
          >
            Jugar de nuevo 🔄
          </button>
          {enlaces.map((e, i) => (
            <Link
              key={e.to}
              to={e.to}
              className={`${i === enlaces.length - 1 ? "bg-[#E9C46A] text-[#1E3D32]" : tema.secundario} px-8 py-3 rounded-2xl font-bold hover:scale-105 transition shadow-lg`}
            >
              {e.texto}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
