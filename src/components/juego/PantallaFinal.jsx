import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexto/AuthContexto";
import { guardarResultado } from "../../lib/progreso";
import Franja from "../bordado/Franja";

// Pantalla al terminar un juego: la franja se borda, luego el resultado, la reflexión y los botones.
// `reflexion` puede ser texto o una función que recibe el porcentaje.
// Al aparecer guarda el resultado en el progreso del niño (una vez por partida).
// `juego` es el id de src/data/juegos.js; `registro` sustituye a { puntos, porcentaje } si el juego
// mide de otra forma (el memorama cuenta intentos).
export default function PantallaFinal({
  juego,
  registro,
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
  const { usuario } = useAuth();
  const [guardado, setGuardado] = useState("guardando");
  const yaGuardado = useRef(false);
  const datos = registro ?? { puntos, porcentaje };

  useEffect(() => {
    // El ref evita guardar dos veces cuando React monta el efecto de nuevo en desarrollo.
    if (yaGuardado.current || !usuario || !juego) return;
    yaGuardado.current = true;
    guardarResultado(usuario.uid, juego, datos)
      .then(() => setGuardado("listo"))
      .catch((e) => {
        console.warn("No se pudo guardar el progreso", e);
        setGuardado("error");
      });
  });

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

          {juego && (
            <p role="status" className={`text-sm mb-4 ${guardado === "error" ? "text-caoba font-bold" : "text-tinta"}`}>
              {guardado === "guardando" && "Guardando en tu progreso…"}
              {guardado === "listo" && "Guardado en tu progreso."}
              {guardado === "error" && "No se pudo guardar tu progreso. Revisa tu conexión a internet."}
            </p>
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
