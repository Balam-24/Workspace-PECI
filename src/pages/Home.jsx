import { useState } from "react";
import { Link } from "react-router-dom";
import Friso from "../components/puuc/Friso";
import Columnillas from "../components/puuc/Columnillas";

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
    imagen: "/juegos/seccion-ambiente.webp",
    tema: "tema-ambiente",
    ruta: "/medio-ambiente",
  },
  {
    titulo: "Lengua Maya",
    maya: "Maayat'aan",
    descripcion: "Escucha y juega con palabras en maya: la naturaleza, los animales, la familia y la comida.",
    imagen: "/juegos/seccion-lengua.webp",
    tema: "tema-lengua",
    ruta: "/lengua-maya",
  },
  {
    titulo: "Saberes Ancestrales",
    maya: "Nukuch K'aaba'",
    descripcion: "Conoce la milpa y las plantas que se cultivan en los solares de Yucatán.",
    imagen: "/juegos/seccion-saberes.webp",
    tema: "tema-milpa",
    ruta: "/saberes",
  },
];

const destacados = [
  { nombre: "Memorama del Cenote", ruta: "/game/cenote/memorama", imagen: "/juegos/juego-memorama-cenote.webp", tema: "tema-cenote" },
  { nombre: "Salva el Cenote", ruta: "/game/cenote/arrastra", imagen: "/juegos/juego-salva-cenote.webp", tema: "tema-cenote" },
  { nombre: "Clasifica la Basura", ruta: "/game/reciclaje", imagen: "/juegos/juego-clasifica-basura.webp", tema: "tema-ambiente" },
  { nombre: "Construye tu Milpa", ruta: "/game/milpa/construye", imagen: "/juegos/juego-construye-milpa.webp", tema: "tema-milpa" },
];

// Destello de cuatro puntas, como los del jaguar de la portada.
function Destello({ tamano = 16, className = "" }) {
  return (
    <svg viewBox="0 0 20 20" width={tamano} height={tamano} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M10 0C11 6 14 9 20 10C14 11 11 14 10 20C9 14 6 11 0 10C6 9 9 6 10 0Z" fill="#f8d675" />
    </svg>
  );
}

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
      <div className="bg-selva-noche bg-[radial-gradient(ellipse_at_75%_45%,#2f6b4f_0%,transparent_60%)] overflow-hidden">
        <header className="text-piedra max-w-6xl mx-auto px-5 pt-10 md:pt-14 pb-10 md:pb-6 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <p lang="yua" className="italic text-ocre text-xl font-bold flex items-center gap-2">
              <Destello tamano={18} />
              Ko'ox kanik yéetel báaxal
              <Destello tamano={14} />
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem] font-extrabold tracking-tight leading-[0.95] mt-3 drop-shadow-[0_4px_0_rgba(0,0,0,0.25)]">
              Aprende la{" "}
              <span className="bg-linear-to-b from-[#f8d675] to-[#eea83a] bg-clip-text text-transparent">
                cultura maya jugando
              </span>
            </h1>
            <p className="text-lg text-piedra/90 max-w-xl mt-5">
              Juegos sobre el cenote, la selva, la milpa y la lengua maya, hechos en Oxkutzcab para niñas y niños de Yucatán.
            </p>
            <span className="relative inline-block mt-7">
              <Link to="/medio-ambiente" className="boton text-lg">
                Empezar a jugar
              </Link>
              <Destello tamano={22} className="absolute -top-3 -right-3 pointer-events-none" />
            </span>
          </div>
          <img
            src="/jaguar-selva.webp"
            alt="El jaguar de MayaPlay saluda en la selva junto a un tucán y una estela maya"
            className="w-full max-w-sm mx-auto md:max-w-none md:w-[38vw] lg:w-[460px] xl:w-[500px] md:-mr-6"
          />
        </header>
      </div>

      <section className="max-w-6xl mx-auto py-14 px-5">
        <h2 className="text-4xl font-extrabold mb-8 text-piedra">Secciones</h2>
        <ul className="grid md:grid-cols-3 gap-5">
          {secciones.map((s) => (
            <li key={s.ruta} className={s.tema}>
              <Link
                to={s.ruta}
                className="group h-full bg-piedra border-[2.5px] border-hilo rounded-2xl overflow-hidden flex flex-col shadow-[0_5px_0_#16302a] active:translate-y-1 active:shadow-[0_1px_0_var(--color-hilo)] transition-[transform,box-shadow] duration-75"
              >
                <div className="bg-(--hilo) h-60 p-3 flex items-center justify-center overflow-hidden">
                  <img src={s.imagen} alt="" className="max-h-full max-w-full object-contain" />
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
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {destacados.map((j) => (
              <li key={j.ruta} className={j.tema}>
                <Link
                  to={j.ruta}
                  className="group h-full bg-piedra border-[2.5px] border-hilo rounded-xl overflow-hidden flex flex-col shadow-[0_4px_0_#16302a] active:translate-y-1 active:shadow-none transition-[transform,box-shadow] duration-75"
                >
                  <span className="bg-(--hilo) h-32 md:h-44 p-2 md:p-3 flex items-center justify-center overflow-hidden">
                    <img src={j.imagen} alt="" className="max-h-full max-w-full object-contain" />
                  </span>
                  <span className="p-2 md:p-3 text-sm md:text-base font-bold text-center flex-1 grid place-items-center group-hover:bg-piedra-clara">{j.nombre}</span>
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
