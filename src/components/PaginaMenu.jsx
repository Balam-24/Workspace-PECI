import { Link } from "react-router-dom";
import { temas } from "../data/temas";
import Friso from "./puuc/Friso";
import Motivo from "./bordado/Motivo";
import Destello from "./Destello";

// Página de menú: encabezado de la sección, tarjetas de juegos y un dato curioso.
// El contenido viene de src/data/menus.js. Si el menú trae `decoracion`, el encabezado lleva
// ilustración, la página va sobre selva de noche con hojas a los lados y las tarjetas se centran.
export default function PaginaMenu({ menu }) {
  const tema = temas[menu.tema];
  const deco = menu.decoracion;

  return (
    <main className={`min-h-screen text-hilo ${tema.hilo} ${deco ? "bg-selva-noche" : "bg-selva"}`}>
      <header className="relative overflow-hidden bg-(--hilo) text-(--sobre-hilo)">
        {deco && (
          <>
            <img src={deco.heroeIzquierda} alt="" className="hidden lg:block absolute left-0 top-0 h-full w-auto" />
            <img
              src={deco.heroe}
              alt=""
              className="hidden md:block absolute right-0 bottom-0 h-full w-auto max-w-[55%] object-cover object-left"
            />
          </>
        )}
        <div className={`relative max-w-5xl mx-auto px-6 md:px-8 pt-6 ${deco ? "pb-10 md:min-h-72" : "pb-12"}`}>
          <Link to={menu.volver} className="font-bold hover:underline underline-offset-4">
            ← {menu.volver === "/" ? "Volver al inicio" : "Volver"}
          </Link>
          <div className={deco ? "md:max-w-[52%]" : ""}>
            <h1
              className={`font-extrabold tracking-tight leading-none mt-8 ${
                deco ? "text-4xl md:text-[2.75rem] lg:text-5xl drop-shadow-[0_3px_0_rgba(0,0,0,0.25)]" : "text-5xl md:text-7xl"
              }`}
            >
              {menu.titulo}
            </h1>
            <p lang="yua" className={`italic text-xl md:text-2xl mt-2 ${deco ? "font-bold text-ocre" : ""}`}>
              {menu.maya}
            </p>
            <p className="text-lg md:text-xl max-w-2xl mt-5">{menu.descripcion}</p>
            {menu.descripcionMaya && (
              <p lang="yua" className="italic text-sm mt-2 max-w-2xl opacity-85">{menu.descripcionMaya}</p>
            )}
          </div>
        </div>
      </header>
      <Friso alto={72} />

      <div className="relative">
        {deco && (
          <>
            <img src={deco.ladoIzquierdo} alt="" className="hidden xl:block absolute left-0 top-0 w-60 pointer-events-none" />
            <img src={deco.ladoDerecho} alt="" className="hidden xl:block absolute right-0 top-0 w-60 pointer-events-none" />
          </>
        )}

        <section className="relative px-6 md:px-8 py-10 max-w-5xl mx-auto">
          {deco ? (
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-extrabold text-piedra inline-flex items-center gap-3">
                <Destello tamano={20} />
                {menu.elige.texto}
                <Destello tamano={20} />
              </h2>
              <p lang="yua" className="italic font-bold text-ocre">{menu.elige.maya}</p>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-extrabold text-piedra">{menu.elige.texto}</h2>
              <p lang="yua" className="italic font-bold text-ocre mb-6">{menu.elige.maya}</p>
            </>
          )}

          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {menu.juegos.map((juego) => (
              <li key={juego.ruta}>
                <Link
                  to={juego.ruta}
                  className={`group h-full bg-piedra border-[2.5px] rounded-2xl overflow-hidden flex flex-col active:translate-y-1 transition-[transform,box-shadow] duration-75 ${
                    deco
                      ? "border-ocre shadow-[0_5px_0_#0f2a1f] active:shadow-none text-center"
                      : "border-hilo shadow-[0_5px_0_#16302a] active:shadow-[0_1px_0_var(--color-hilo)]"
                  }`}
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
                  <div className={`p-5 flex flex-col flex-1 ${deco ? "items-center" : ""}`}>
                    <h3 className="text-2xl font-extrabold">{juego.titulo}</h3>
                    <p lang="yua" className="italic text-caoba text-sm mb-3">{juego.maya}</p>
                    <p className="text-tinta leading-relaxed">{juego.descripcion}</p>
                    {juego.descripcionMaya && !deco && (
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
      </div>
    </main>
  );
}
