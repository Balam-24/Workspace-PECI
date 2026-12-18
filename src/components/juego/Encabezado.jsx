import { Link } from "react-router-dom";

// Encabezado de cada juego: enlace para volver, título, título en maya y texto opcional.
export default function Encabezado({ tema, volver, titulo, maya, children }) {
  return (
    <header className={`w-full px-6 py-8 ${tema.hero}`}>
      <div className="max-w-3xl mx-auto">
        <Link to={volver} className={`${tema.claro} font-bold hover:text-white transition`}>
          ← Volver
        </Link>
        <h1 className="text-4xl font-bold text-white mt-3 mb-1">{titulo}</h1>
        {maya && <p className={`italic ${tema.claro} mb-2`}>{maya}</p>}
        {children}
      </div>
    </header>
  );
}
