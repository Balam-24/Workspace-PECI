import { Link } from "react-router-dom";
import { temas } from "../data/temas";
import Friso from "./puuc/Friso";
import Motivo from "./bordado/Motivo";

// Página de menú: encabezado de la sección, tarjetas de juegos y un dato curioso.
// El contenido viene de src/data/menus.js.
export default function PaginaMenu({ menu }) {
  const tema = temas[menu.tema];

  return (
    <main className={`min-h-screen bg-selva text-hilo ${tema.hilo}`}>
      <header className="bg-(--hilo) text-(--sobre-hilo) px-6 md:px-8 pt-6 pb-12">
        <div className="max-w-5xl mx-auto">
          <Link to={menu.volver} className="font-bold hover:underline underline-offset-4">
            ← {menu.volver === "/" ? "Volver al inicio" : "Volver"}
          </Link>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none mt-8">{menu.titulo}</h1>
          <p lang="yua" className="italic text-xl md:text-2xl mt-2">{menu.maya}</p>
          <p className="text-lg md:text-xl max-w-2xl mt-5">{menu.descripcion}</p>
          {menu.descripcionMaya && (
            <p lang="yua" className="italic text-sm mt-2 max-w-2xl opacity-85">{menu.descripcionMaya}</p>
          )}
        </div>
      </header>
      <Friso alto={72} />

      <section className="px-6 md:px-8 py-10 max-w-5xl mx-auto">
        <h2 className="text-3xl font-extrabold text-piedra">{menu.elige.texto}</h2>
        <p lang="yua" className="italic font-bold text-ocre mb-6">{menu.elige.maya}</p>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menu.juegos.map((juego) => (
            <li key={juego.ruta}>
              <Link
                to={juego.ruta}
                className="group h-full bg-piedra border-[2.5px] border-hilo rounded-2xl overflow-hidden flex flex-col shadow-[0_5px_0_#16302a] active:translate-y-1 active:shadow-[0_1px_0_var(--color-hilo)] transition-[transform,box-shadow] duration-75"
              >
                {juego.imagen ? (
                  <div className="bg-(--hilo) h-56 p-3 flex items-center justify-center overflow-hidden">
                    <img src={juego.imagen} alt="" className="max-h-full max-w-full object-contain" />
                  </div>
                ) : (
                  <div className="bg-(--hilo) h-32 grid place-items-center">
                    <Motivo nombre={juego.motivo} color="var(--sobre-hilo)" tamano={72} />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-2xl font-extrabold">{juego.titulo}</h3>
                  <p lang="yua" className="italic text-caoba text-sm mb-3">{juego.maya}</p>
                  <p className="text-tinta leading-relaxed">{juego.descripcion}</p>
                  {juego.descripcionMaya && (
                    <p lang="yua" className="text-sm italic text-caoba/85 leading-relaxed mt-2">{juego.descripcionMaya}</p>
                  )}
                  <span className="mt-auto pt-5">
                    <span className="inline-block bg-ocre border-2 border-hilo rounded-full px-5 py-1.5 font-bold group-hover:bg-piedra-clara">
                      {menu.boton ?? "¡A jugar!"}
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <aside className="mt-10 bg-piedra border-[2.5px] border-dashed border-hilo rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-extrabold">{menu.dato.titulo}</h2>
          <p lang="yua" className="italic text-caoba text-sm">{menu.dato.maya}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-lg">{menu.dato.texto}</p>
          {menu.dato.textoMaya && <p lang="yua" className="italic text-caoba text-sm mt-2">{menu.dato.textoMaya}</p>}
        </aside>
      </section>
    </main>
  );
}
