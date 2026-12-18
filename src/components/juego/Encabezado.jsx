import { Link } from "react-router-dom";
import Friso from "../puuc/Friso";

// Encabezado de cada juego: enlace para volver, título, título en maya y texto opcional.
// Los colores salen del tema de la sección (--hilo y --sobre-hilo).
export default function Encabezado({ tema, volver, titulo, maya, children }) {
  return (
    <header className={`w-full ${tema.hilo}`}>
      <div className="bg-(--hilo) text-(--sobre-hilo) px-6 pt-5 pb-6">
        <div className="max-w-3xl mx-auto">
          <Link to={volver} className="font-bold underline-offset-4 hover:underline">
            ← Volver
          </Link>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 tracking-tight">{titulo}</h1>
          {maya && <p lang="yua" className="italic text-lg mt-1">{maya}</p>}
          {children && <div className="mt-2">{children}</div>}
        </div>
      </div>
      <Friso alto={56} />
    </header>
  );
}
