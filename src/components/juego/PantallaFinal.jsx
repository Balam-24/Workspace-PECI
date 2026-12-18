import { Link } from "react-router-dom";
import Franja from "../bordado/Franja";

// Pantalla al terminar un juego: la franja se borda, luego el resultado, la reflexión y los botones.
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
  onReiniciar,
  enlaces = [],
}) {
  const texto = typeof reflexion === "function" ? reflexion(porcentaje) : reflexion;

  return (
    <main className={`min-h-screen flex flex-col items-center justify-center p-6 md:p-10 bg-selva text-hilo ${tema.hilo}`}>
      <div className="bg-piedra-clara border-[3px] border-hilo rounded-2xl max-w-xl w-full overflow-hidden shadow-[0_6px_0_#16302a]">
        <div className="px-8 pt-7">
          <Franja animada n={9} />
        </div>
        <div className="p-8 text-center">
          <h2 className="text-4xl font-extrabold">{titulo}</h2>
          {maya && <p lang="yua" className="italic text-caoba mt-1">{maya}</p>}

          <div className="my-6">
            {resultado ?? <p className="text-5xl font-bold tabular-nums">{puntos} pts</p>}
            {porcentaje != null && (
              <>
                <p className="text-tinta mt-1">{porcentaje}% correcto</p>
                <div className="w-full bg-piedra rounded-full h-2.5 mt-3 overflow-hidden">
                  <div className="h-full bg-jade" style={{ width: `${porcentaje}%` }} />
                </div>
              </>
            )}
          </div>

          {texto && (
            <div className="bg-ocre-claro border-2 border-dashed border-ocre rounded-xl p-5 text-left mb-6">
              <p className="font-bold mb-1">Para pensar</p>
              <p className="leading-relaxed">{texto}</p>
              {reflexionMaya && <p lang="yua" className="text-sm italic text-caoba mt-3">{reflexionMaya}</p>}
            </div>
          )}

          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={onReiniciar} className="boton">
              Jugar de nuevo
            </button>
            {enlaces.map((e) => (
              <Link
                key={e.to}
                to={e.to}
                className="boton boton-blanco"
              >
                {e.texto}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
