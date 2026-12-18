import { Link } from "react-router-dom";
import { temas } from "../data/temas";

// Página de menú: encabezado de la sección, tarjetas de juegos y un dato curioso.
// El contenido viene de src/data/menus.js.
export default function PaginaMenu({ menu }) {
  const tema = temas[menu.tema];
  const columnas = menu.juegos.length === 3 ? "md:grid-cols-3 max-w-6xl" : "md:grid-cols-2 max-w-4xl";

  return (
    <main className={`min-h-screen ${tema.pagina}`}>
      <header className={`px-6 md:px-8 py-12 ${tema.hero}`}>
        <Link to={menu.volver} className={`${tema.claro} font-bold text-lg hover:text-white transition`}>
          ← {menu.volver === "/" ? "Volver al inicio" : "Volver"}
        </Link>

        <div className="mt-6 text-center">
          <div className="text-8xl mb-4" aria-hidden="true">{menu.emoji}</div>
          <p className={`inline-block bg-white/10 ${tema.claro} text-sm font-bold px-4 py-1 rounded-full mb-4`}>
            {menu.etiqueta}
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-2">{menu.titulo}</h1>
          <p className={`italic ${tema.claro} text-xl mb-4`}>{menu.maya}</p>
          <p className={`${tema.suave} text-lg max-w-xl mx-auto`}>{menu.descripcion}</p>
          {menu.descripcionMaya && (
            <p className={`italic ${tema.claro} text-sm mt-2 max-w-xl mx-auto`}>{menu.descripcionMaya}</p>
          )}
        </div>
      </header>

      <svg viewBox="0 0 1440 80" className="w-full -mt-px block" aria-hidden="true">
        <path fill={tema.ola} d="M0,40 C480,80 960,0 1440,40 L1440,0 L0,0 Z" />
      </svg>

      <section className="px-6 md:px-8 pb-16 -mt-4">
        <h2 className={`text-center font-bold text-xl mb-2 ${tema.titulo}`}>{menu.elige.texto}</h2>
        <p className="text-center italic text-[#A98467] text-sm mb-10">{menu.elige.maya}</p>

        <div className={`grid gap-8 mx-auto ${columnas}`}>
          {menu.juegos.map((juego) => (
            <article
              key={juego.ruta}
              className="bg-white rounded-[30px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className={`${juego.fondo} p-8 text-center text-8xl`} aria-hidden="true">
                {juego.emoji}
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-1">{juego.titulo}</h3>
                <p className="italic text-[#A98467] text-sm mb-4">{juego.maya}</p>
                <p className="text-gray-600 leading-relaxed mb-1 text-sm">{juego.descripcion}</p>
                {juego.descripcionMaya && (
                  <p className="text-xs italic text-[#A98467] leading-relaxed">{juego.descripcionMaya}</p>
                )}
                <div className="mt-auto pt-6">
                  <Link
                    to={juego.ruta}
                    className={`${juego.boton} text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition duration-300 w-full text-center block text-lg shadow-lg`}
                  >
                    {menu.boton ?? "¡Jugar ahora! 🎮"}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className={`mt-12 mx-auto max-w-4xl ${tema.hero} rounded-[30px] p-8 text-center shadow-2xl`}>
          <p className="text-5xl mb-3" aria-hidden="true">{menu.dato.emoji}</p>
          <h2 className="text-3xl font-bold text-white mb-2">{menu.dato.titulo}</h2>
          <p className={`italic ${tema.claro} mb-3`}>{menu.dato.maya}</p>
          <p className={`${tema.suave} max-w-xl mx-auto`}>{menu.dato.texto}</p>
          {menu.dato.textoMaya && <p className={`italic ${tema.claro} text-sm mt-3`}>{menu.dato.textoMaya}</p>}
        </aside>
      </section>
    </main>
  );
}
