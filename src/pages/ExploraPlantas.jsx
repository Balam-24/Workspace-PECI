import { useState } from "react";
import { Link } from "react-router-dom";
import { plantas, AVISO_PLANTAS } from "../data/plantas";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";

const tema = temas.plantas;

export default function ExploraPlantas() {
  const [activa, setActiva] = useState(null);
  const [visitadas, setVisitadas] = useState([]);

  const explorar = (planta) => {
    setActiva(planta);
    if (!visitadas.includes(planta.nombre)) {
      setVisitadas(prev => [...prev, planta.nombre]);
    }
  };

 return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/saberes/plantas" titulo="Explora las Plantas" maya="Kaxtik le paak'alo'ob">
        <p className="text-sm">Toca cada planta para saber cómo es, de dónde viene y cómo la usan las familias de Yucatán.</p>
        <p role="note" className="mt-4 bg-white text-hilo border-2 border-hilo rounded-xl px-4 py-3 text-sm font-bold">{AVISO_PLANTAS}</p>
      </Encabezado>
      <Marcador tema={tema} etiqueta="Plantas exploradas" contador={`${visitadas.length} / ${plantas.length}`} />

      <div className="p-6 w-full max-w-4xl">

        {/* Grid de plantas */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {plantas.map((planta, i) => (
            <button
              key={i}
              onClick={() => explorar(planta)}
              className={`${planta.color} border-2 rounded-3xl p-5 text-center transition duration-300
                ${activa?.nombre === planta.nombre ? "ring-4 ring-green-400 scale-105" : ""}
              `}
            >
              <div className="text-5xl mb-2">{planta.emoji}</div>
              <p className="font-bold text-hilo text-sm">{planta.nombre}</p>
              <p className="text-xs italic text-caoba">{planta.maya}</p>
              {visitadas.includes(planta.nombre) && (
                <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full mt-2 inline-block">✓ Explorada</span>
              )}
            </button>
          ))}
        </div>

        {/* Detalle de planta */}
        {activa && (
          <div className="bg-white rounded-2xl border-2 border-hilo p-8 w-full">
            <div className="text-center mb-4">
              <span className="text-7xl">{activa.emoji}</span>
            </div>
            <h2 className="text-3xl font-bold text-hilo text-center mb-1">{activa.nombre}</h2>
            <p className="italic text-caoba text-center mb-6">{activa.maya}</p>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-4 border-2 border-hilo/20">
                <p className="font-bold text-jade mb-1">¿Cómo es?</p>
                <p className="text-hilo">{activa.comoEs}</p>
              </div>

              <div className="bg-white rounded-xl p-4 border-2 border-hilo/20">
                <p className="font-bold text-azul-maya mb-1">¿De dónde viene?</p>
                <p className="text-hilo">{activa.origen}</p>
              </div>

              <div className="bg-ocre-claro rounded-2xl p-4 border-l-4 border-ocre">
                <p className="font-bold text-hilo mb-1">En las casas de Yucatán</p>
                <p className="text-hilo">{activa.tradicion}</p>
              </div>
            </div>

            {visitadas.length === plantas.length && (
              <div className="mt-6 text-center">
                <p className="text-2xl font-bold text-green-700 mb-4">¡Exploraste todas las plantas!</p>
                <Link
                  to="/saberes/plantas/identifica"
                  className="inline-block bg-green-700 text-white px-8 py-3 rounded-2xl font-bold transition"
                >
                  Ahora juega Identifica la Planta
                </Link>
              </div>
            )}
          </div>
        )}

        {!activa && (
          <div className="bg-white rounded-2xl p-8 w-full text-center">
            <p className="text-tinta">Toca una planta para conocerla</p>
          </div>
        )}
      </div>
    </main>
  );
}
