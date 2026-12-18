import { useState } from "react";
import { Link } from "react-router-dom";
import Friso from "../components/puuc/Friso";
import Columnillas from "../components/puuc/Columnillas";
import Motivo from "../components/bordado/Motivo";

const enlaces = [
  { to: "/", texto: "Inicio" },
  { to: "/medio-ambiente", texto: "Juegos" },
  { to: "/lengua-maya", texto: "Lengua Maya" },
  { to: "/progreso", texto: "Progreso" },
];

const secciones = [
  {
    titulo: "Cuidado del Medio Ambiente",
    maya: "U Kúuchil Lu'um",
    descripcion: "Cuida el agua, los animales y la selva con juegos sobre el cenote, la basura y los árboles.",
    motivo: "arbol",
    tema: "tema-ambiente",
    ruta: "/medio-ambiente",
  },
  {
    titulo: "Lengua Maya",
    maya: "Maayat'aan",
    descripcion: "Escucha y juega con palabras en maya: la naturaleza, los animales, la familia y la comida.",
    motivo: "greca",
    tema: "tema-lengua",
    ruta: "/lengua-maya",
  },
  {
    titulo: "Saberes Ancestrales",
    maya: "Nukuch K'aaba'",
    descripcion: "Conoce la milpa y las plantas que se cultivan en los solares de Yucatán.",
    motivo: "maiz",
    tema: "tema-milpa",
    ruta: "/saberes",
  },
];

const destacados = [
  { nombre: "Memorama del Cenote", ruta: "/game/cenote/memorama", motivo: "rombo", tema: "tema-cenote" },
  { nombre: "Salva el Cenote", ruta: "/game/cenote/arrastra", motivo: "gota", tema: "tema-cenote" },
  { nombre: "Clasifica la Basura", ruta: "/game/reciclaje", motivo: "greca", tema: "tema-ambiente" },
  { nombre: "Construye tu Milpa", ruta: "/game/milpa/construye", motivo: "maiz", tema: "tema-milpa" },
];

export default function Home() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div className="min-h-screen bg-selva text-hilo">
      <nav className="bg-selva-oscura text-piedra">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-5 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-12 w-12 object-contain" />
            <span className="font-titulo text-2xl font-extrabold">MayaPlay</span>
          </Link>

          <div className="hidden md:flex gap-8">
            {enlaces.map((e) => (
              <Link key={e.to} to={e.to} className="hover:text-ocre transition">{e.texto}</Link>
            ))}
          </div>

          <button
            className="md:hidden text-3xl leading-none px-2"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-expanded={menuAbierto}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          >
            {menuAbierto ? "✕" : "☰"}
          </button>
        </div>

        {menuAbierto && (
          <div className="md:hidden flex flex-col px-6 pb-4 border-t border-piedra/20">
            {enlaces.map((e) => (
              <Link key={e.to} to={e.to} onClick={() => setMenuAbierto(false)} className="py-3 hover:text-ocre">
                {e.texto}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <Friso alto={72} />
      <header className="text-piedra max-w-6xl mx-auto px-5 pt-12 md:pt-16 pb-10 grid md:grid-cols-[1fr_auto] gap-8 items-end">
        <div>
          <p lang="yua" className="italic text-ocre text-xl font-bold">Ko'ox kanik yéetel báaxal</p>
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight leading-[0.92] mt-3">
            Aprende la cultura maya jugando
          </h1>
          <p className="text-lg text-piedra/90 max-w-xl mt-5">
            Juegos sobre el cenote, la selva, la milpa y la lengua maya, hechos en Oxkutzcab para niñas y niños de Yucatán.
          </p>
          <Link
            to="/medio-ambiente"
            className="boton mt-7 text-lg"
          >
            Empezar a jugar
          </Link>
        </div>
        <img src="/jaguar.png" alt="" className="hidden md:block w-64" />
      </header>

      <section className="max-w-6xl mx-auto py-14 px-5">
        <h2 className="text-4xl font-extrabold mb-8 text-piedra">Secciones</h2>
        <ul className="grid md:grid-cols-3 gap-5">
          {secciones.map((s) => (
            <li key={s.ruta} className={s.tema}>
              <Link
                to={s.ruta}
                className="group h-full bg-piedra border-[2.5px] border-hilo rounded-2xl overflow-hidden flex flex-col shadow-[0_5px_0_#16302a] active:translate-y-1 active:shadow-[0_1px_0_var(--color-hilo)] transition-[transform,box-shadow] duration-75"
              >
                <div className="bg-(--hilo) h-36 grid place-items-center">
                  <Motivo nombre={s.motivo} color="var(--sobre-hilo)" tamano={84} />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-extrabold">{s.titulo}</h3>
                  <p lang="yua" className="italic text-caoba mb-3">{s.maya}</p>
                  <p className="text-tinta leading-relaxed">{s.descripcion}</p>
                  <span className="mt-auto pt-5">
                    <span className="inline-block bg-ocre border-2 border-hilo rounded-full px-5 py-1.5 font-bold group-hover:bg-piedra-clara">
                      Explorar
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-selva-oscura py-14">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-4xl font-extrabold mb-8 text-piedra">Para empezar</h2>
          <ul className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {destacados.map((j) => (
              <li key={j.ruta} className={j.tema}>
                <Link
                  to={j.ruta}
                  className="flex items-center gap-4 bg-piedra border-[2.5px] border-hilo rounded-xl p-3 font-bold hover:bg-ocre-claro transition"
                >
                  <span className="bg-(--hilo) rounded-lg p-1.5 shrink-0"><Motivo nombre={j.motivo} color="var(--sobre-hilo)" tamano={32} /></span>
                  {j.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="bg-selva-oscura text-piedra">
        <Columnillas alto={38} />
        <div className="py-8 text-center">
          <p className="font-titulo text-2xl font-extrabold">MayaPlay</p>
          <p className="mt-2 text-piedra/75">Aprender jugando sobre la cultura maya y el medio ambiente.</p>
        </div>
      </footer>
    </div>
  );
}
