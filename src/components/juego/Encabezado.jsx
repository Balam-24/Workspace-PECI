import { Link } from "react-router-dom";
import Friso from "../puuc/Friso";

// Encabezado de cada juego: enlace para volver, título, título en maya y texto opcional.
// Los colores salen del tema de la sección (--hilo y --sobre-hilo).
// `escena` (opcional) pone ilustraciones a los lados sobre un fondo propio:
// { fondo: clases de Tailwind, izquierda: url, derecha: url }.
export default function Encabezado({ tema, volver, titulo, maya, escena, children }) {
  return (
    <header className={`w-full ${tema.hilo}`}>
      <div
        className={`relative overflow-hidden px-6 pt-4 pb-5 ${
          escena ? `${escena.fondo} text-piedra md:min-h-46` : "bg-(--hilo) text-(--sobre-hilo)"
        }`}
      >
        {escena && (
          <>
            <img src={escena.izquierda} alt="" className="hidden lg:block absolute left-0 top-0 h-full w-auto" />
            <img src={escena.derecha} alt="" className="hidden md:block absolute right-0 top-0 h-full w-auto max-w-[50%] object-cover object-left" />
          </>
        )}
        <div className={`relative max-w-3xl mx-auto ${escena ? "md:pr-[30%] lg:pr-[16%]" : ""}`}>
          <Link
            to={volver}
            className={
              escena
                ? "inline-block bg-caoba text-piedra border-2 border-ocre rounded-lg px-3 py-1 font-bold shadow-[0_3px_0_#3d1f0f] active:translate-y-0.5 active:shadow-none"
                : "font-bold underline-offset-4 hover:underline"
            }
          >
            ← Volver
          </Link>
          <h1
            className={`font-extrabold mt-3 tracking-tight ${escena ? "text-3xl md:text-4xl lg:text-[2.75rem] " : "text-3xl md:text-5xl "}${
              escena ? "drop-shadow-[0_3px_0_rgba(0,0,0,0.3)]" : ""
            }`}
          >
            {titulo}
          </h1>
          {maya && <p lang="yua" className={`italic text-lg mt-1 ${escena ? "font-bold text-ocre" : ""}`}>{maya}</p>}
          {children && <div className="mt-2">{children}</div>}
        </div>
      </div>
      <Friso alto={56} />
    </header>
  );
}
