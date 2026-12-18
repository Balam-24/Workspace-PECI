import { useState } from "react";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import { categorias } from "../data/vocabulario";
import { pronunciar } from "../lib/voz";

const tema = temas.lengua;

export default function AprenderPalabras() {
  const [categoriaActiva, setCategoriaActiva] = useState(0);
  const [palabraActiva, setPalabraActiva] = useState(null);
  const [aprendidas, setAprendidas] = useState([]);
  const [mostrarMaya, setMostrarMaya] = useState(false);

  const categoria = categorias[categoriaActiva];

  const seleccionar = (palabra) => {
    setPalabraActiva(palabra);
    setMostrarMaya(false);
    const key = `${categoriaActiva}-${palabra.es}`;
    if (!aprendidas.includes(key)) {
      setAprendidas(prev => [...prev, key]);
    }
    pronunciar(palabra.maya);
  };

  const totalAprendidas = aprendidas.length;
  const totalPalabras = categorias.reduce((acc, c) => acc + c.palabras.length, 0);

  return (
    <main className={`min-h-screen ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/lengua-maya" titulo="Aprende Palabras" maya="Ka'ansaj u k'aaba'">
        <p className="text-sm">Toca una palabra para aprender cómo se dice en maya y escucharla</p>
      </Encabezado>
      <Marcador tema={tema} etiqueta="Palabras aprendidas" contador={`${totalAprendidas} / ${totalPalabras}`} />

      <div className="p-6 max-w-4xl mx-auto">

        {/* Categorías */}
        <div className="flex gap-3 mb-8 flex-wrap justify-center">
          {categorias.map((cat, i) => (
            <button
              key={i}
              onClick={() => { setCategoriaActiva(i); setPalabraActiva(null); }}
              className={`px-5 py-3 rounded-2xl font-bold transition duration-200 ${
                categoriaActiva === i
                  ? "bg-(--hilo) text-(--sobre-hilo)"
                  : "bg-white text-hilo border-2 border-hilo/40 hover:border-hilo"
              }`}
            >
              {cat.emoji} {cat.nombre}
              <span className="block text-xs italic opacity-70">{cat.maya}</span>
            </button>
          ))}
        </div>

        {/* Palabras */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {categoria.palabras.map((palabra, i) => {
            const key = `${categoriaActiva}-${palabra.es}`;
            const aprendida = aprendidas.includes(key);
            return (
              <button
                key={i}
                onClick={() => seleccionar(palabra)}
                className={`bg-white rounded-2xl p-4 text-center transition duration-200 border-2
                  ${palabraActiva?.es === palabra.es ? "border-(--hilo) bg-(--hilo)/8" : "border-transparent"}
                  ${aprendida ? "border-green-300" : ""}
                `}
              >
                <div className="text-4xl mb-2">{palabra.emoji}</div>
                <p className="font-bold text-hilo text-sm">{palabra.es}</p>
                {aprendida && <span className="text-xs text-green-600">✓ Aprendida</span>}
              </button>
            );
          })}
        </div>

        {/* Detalle de palabra */}
        {palabraActiva && (
          <div className="bg-white rounded-2xl border-2 border-hilo p-8 text-center">
            <div className="text-8xl mb-4">{palabraActiva.emoji}</div>
            <h2 className="text-3xl font-bold text-hilo mb-2">{palabraActiva.es}</h2>

            <button
              onClick={() => setMostrarMaya(!mostrarMaya)}
              className="bg-(--hilo) text-(--sobre-hilo) px-8 py-3 rounded-2xl font-bold transition mb-4"
            >
              {mostrarMaya ? "Ocultar maya" : "¿Cómo se dice en maya? 🔊"}
            </button>

            {mostrarMaya && (
              <div className="bg-ocre-claro rounded-xl p-6 mt-2">
                <p className="text-5xl font-bold text-caoba mb-2">{palabraActiva.maya}</p>
                <button
                  onClick={() => pronunciar(palabraActiva.maya)}
                  className="bg-hilo text-piedra px-4 py-2 rounded-xl font-bold transition text-sm"
                >
                  🔊 Escuchar de nuevo
                </button>
              </div>
            )}
          </div>
        )}

        {!palabraActiva && (
          <div className="bg-white rounded-2xl p-8 text-center">
            <p className="text-tinta">Toca una palabra para aprender cómo se dice en maya</p>
            <p className="italic text-caoba text-sm mt-2">Taach u k'aaba' — ka'ansaj bix u t'aan maya</p>
          </div>
        )}
      </div>
    </main>
  );
}
