import { useState } from "react";
import { barajar } from "../lib/azar";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";
import { palabras } from "../data/vocabulario";

const pares = palabras(
  "Agua", "Cenote", "Pez", "Tierra", "Árbol",
  "Sol", "Luna", "Tortuga", "Flor", "Jaguar",
);

const colores = [
  "bg-blue-100 border-blue-400",
  "bg-green-100 border-green-400",
  "bg-yellow-100 border-yellow-400",
  "bg-purple-100 border-purple-400",
  "bg-pink-100 border-pink-400",
  "bg-orange-100 border-orange-400",
  "bg-teal-100 border-teal-400",
  "bg-red-100 border-red-400",
  "bg-indigo-100 border-indigo-400",
  "bg-lime-100 border-lime-400",
];

function generarCartas() {
  const cartas = [];
  pares.forEach((par, i) => {
    cartas.push({ id: `es-${i}`, texto: par.es, emoji: par.emoji, grupo: i, tipo: "es", color: colores[i] });
    cartas.push({ id: `maya-${i}`, texto: par.maya, emoji: par.emoji, grupo: i, tipo: "maya", color: colores[i] });
  });
  return barajar(cartas);
}

const tema = temas.cenote;

function MemoramaCenote({ reiniciar }) {
  const [cartas] = useState(generarCartas);
  const [volteadas, setVolteadas] = useState([]);
  const [encontradas, setEncontradas] = useState([]);
  const [intentos, setIntentos] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const [bloqueado, setBloqueado] = useState(false);

  const voltear = (carta) => {
    if (bloqueado) return;
    if (volteadas.find(v => v.id === carta.id)) return;
    if (encontradas.includes(carta.grupo)) return;

    const nuevas = [...volteadas, carta];
    setVolteadas(nuevas);

    if (nuevas.length === 2) {
      setBloqueado(true);
      setIntentos(i => i + 1);
      if (nuevas[0].grupo === nuevas[1].grupo) {
        setTimeout(() => {
          setEncontradas(prev => {
            const updated = [...prev, nuevas[0].grupo];
            if (updated.length === pares.length) setTerminado(true);
            return updated;
          });
          setVolteadas([]);
          setBloqueado(false);
        }, 700);
      } else {
        setTimeout(() => {
          setVolteadas([]);
          setBloqueado(false);
        }, 1000);
      }
    }
  };

  const estaVolteada = (carta) =>
    volteadas.find(v => v.id === carta.id) || encontradas.includes(carta.grupo);

  const estaEncontrada = (carta) => encontradas.includes(carta.grupo);

  if (terminado) {
    return (
      <PantallaFinal
        tema={tema}
        titulo="¡Lo lograste!"
        maya="Ts'o'ok le báaxal — ¡Terminaste!"
        resultado={
          <>
            <p className="text-3xl font-bold text-blue-700">{intentos} intentos</p>
            <p className="text-gray-500 mt-1">
              {intentos <= 12 ? "¡Memoria increíble! 🧠" : intentos <= 18 ? "¡Muy bien! 👍" : "¡Sigue practicando! 💪"}
            </p>
          </>
        }
        icono="🌊"
        reflexion="Conocer las palabras mayas nos conecta con la sabiduría de nuestros ancestros. El idioma maya lleva miles de años describiendo el mundo natural que nos rodea."
        reflexionMaya="Le maaya t'aan ku ts'aik k'aaba' ti' le yok'ol kab — La lengua maya le da nombre al mundo"
        onReiniciar={reiniciar}
        enlaces={[{ to: "/game/cenote", texto: "Volver" }]}
      />
    );
  }

  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/game/cenote" titulo="🃏 Memorama del Cenote" maya="Memorama ts'ono'ot">
        <p className="text-blue-50 text-sm">Une cada palabra en español con su par en maya</p>
        <p className="italic text-blue-200 text-xs mt-1">Ts'aik u k'aaba' español yéetel u k'aaba' maya</p>
      </Encabezado>
      <Marcador tema={tema} etiqueta={`🧠 ${intentos} intentos`} contador={`${encontradas.length}/${pares.length} pares`} />

      <div className="p-6 flex flex-col items-center w-full max-w-3xl">

        <div className="grid grid-cols-4 gap-3 w-full">
          {cartas.map((carta) => (
            <button
              key={carta.id}
              onClick={() => voltear(carta)}
              aria-label={estaVolteada(carta) ? `${carta.texto} (${carta.tipo === "es" ? "español" : "maya"})` : "Carta boca abajo"}
              className={`h-28 rounded-2xl border-2 flex flex-col items-center justify-center cursor-pointer
                font-bold text-center px-2 transition duration-300 shadow-lg
                ${estaVolteada(carta)
                  ? estaEncontrada(carta)
                    ? `${carta.color} scale-95 opacity-80 shadow-none`
                    : `${carta.color} scale-105 shadow-xl`
                  : "hover:scale-105 hover:shadow-xl"
                }
              `}
              style={!estaVolteada(carta) ? {background: "linear-gradient(135deg, #0D47A1, #1565C0)", borderColor: "#0A3270"} : {}}
            >
              {estaVolteada(carta) ? (
                <>
                  <span className="text-2xl mb-1">{carta.emoji}</span>
                  <span className={`text-sm font-bold ${estaEncontrada(carta) ? "text-gray-500" : "text-gray-800"}`}>
                    {carta.texto}
                  </span>
                  <span className="text-xs text-gray-400 mt-1">
                    {carta.tipo === "es" ? "Español" : "Maya"}
                  </span>
                </>
              ) : (
                <span className="text-3xl">🌊</span>
              )}
            </button>
          ))}
        </div>

        <p className="mt-8 text-blue-900 font-bold text-lg">
          {encontradas.length} / {pares.length} pares encontrados
        </p>
      </div>
    </main>
  );
}

export default conReinicio(MemoramaCenote);