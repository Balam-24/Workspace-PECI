import { useState } from "react";
import { barajar } from "../lib/azar";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Motivo from "../components/bordado/Motivo";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";
import { palabras } from "../data/vocabulario";

const pares = palabras(
  "Agua", "Cenote", "Pez", "Tierra", "Árbol",
  "Sol", "Luna", "Tortuga", "Flor", "Jaguar",
);

function generarCartas() {
  const cartas = [];
  pares.forEach((par, i) => {
    cartas.push({ id: `es-${i}`, texto: par.es, emoji: par.emoji, grupo: i, tipo: "es" });
    cartas.push({ id: `maya-${i}`, texto: par.maya, emoji: par.emoji, grupo: i, tipo: "maya" });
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
        juego="memorama-cenote"
        registro={{ puntos: null, porcentaje: Math.min(100, Math.round((pares.length / intentos) * 100)) }}
        tema={tema}
        titulo="¡Lo lograste!"
        maya="Ts'o'ok le báaxal — ¡Terminaste!"
        resultado={
          <>
            <p className="text-3xl font-bold text-hilo">{intentos} intentos</p>
            <p className="text-tinta mt-1">
              {intentos <= 12 ? "¡Memoria increíble!" : intentos <= 18 ? "¡Muy bien!" : "¡Sigue practicando!"}
            </p>
          </>
        }
        reflexion="Conocer las palabras mayas nos conecta con la sabiduría de nuestros ancestros. El idioma maya lleva miles de años describiendo el mundo natural que nos rodea."
        reflexionMaya="Le maaya t'aan ku ts'aik k'aaba' ti' le yok'ol kab — La lengua maya le da nombre al mundo"
        onReiniciar={reiniciar}
        enlaces={[{ to: "/game/cenote", texto: "Volver" }]}
      />
    );
  }

  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/game/cenote" titulo="Memorama del Cenote" maya="Memorama ts'ono'ot">
        <p className="text-sm">Une cada palabra en español con su par en maya</p>
        <p lang="yua" className="italic text-xs mt-1">Ts'aik u k'aaba' español yéetel u k'aaba' maya</p>
      </Encabezado>
      <Marcador tema={tema} etiqueta={`${intentos} intentos`} contador={`${encontradas.length}/${pares.length} pares`} />

      <div className="p-6 flex flex-col items-center w-full max-w-3xl">

        <div className="grid grid-cols-4 gap-3 w-full">
          {cartas.map((carta) => (
            <button
              key={carta.id}
              onClick={() => voltear(carta)}
              aria-label={estaVolteada(carta) ? `${carta.texto} (${carta.tipo === "es" ? "español" : "maya"})` : "Carta boca abajo"}
              className={`h-28 rounded-xl border-2 border-hilo flex flex-col items-center justify-center
                font-bold text-center px-2 transition duration-300
                ${estaVolteada(carta)
                  ? estaEncontrada(carta)
                    ? "bg-ocre-claro text-tinta"
                    : "bg-white -translate-y-1"
                  : "bg-(--hilo) hover:-translate-y-1"
                }
              `}
            >
              {estaVolteada(carta) ? (
                <>
                  <span className="text-2xl mb-1">{carta.emoji}</span>
                  <span className={`text-sm font-bold ${estaEncontrada(carta) ? "text-tinta" : "text-hilo"}`}>
                    {carta.texto}
                  </span>
                  <span className="text-xs text-tinta mt-1">
                    {carta.tipo === "es" ? "Español" : "Maya"}
                  </span>
                </>
              ) : (
                <Motivo nombre="gota" color="var(--sobre-hilo)" tamano={40} />
              )}
            </button>
          ))}
        </div>

        <p className="mt-8 text-hilo font-bold text-lg">
          {encontradas.length} / {pares.length} pares encontrados
        </p>
      </div>
    </main>
  );
}

export default conReinicio(MemoramaCenote);