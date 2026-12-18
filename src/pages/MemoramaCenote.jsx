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

function generarCartas() {
  const cartas = [];
  pares.forEach((par, i) => {
    cartas.push({ id: `es-${i}`, texto: par.es, emoji: par.emoji, grupo: i, tipo: "es" });
    cartas.push({ id: `maya-${i}`, texto: par.maya, emoji: par.emoji, grupo: i, tipo: "maya" });
  });
  return barajar(cartas);
}

const tema = temas.cenote;
const RUTA = "/juegos/memorama";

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
    <main className={`relative min-h-screen flex flex-col items-center overflow-hidden ${tema.pagina}`}>
      <Encabezado
        tema={tema}
        volver="/game/cenote"
        titulo="Memorama del Cenote"
        maya="Memorama ts'ono'ot"
        escena={{
          fondo: "bg-linear-to-b from-[#38a8b3] via-[#1f7d93] to-[#17576f]",
          izquierda: `${RUTA}/cenote-izq.webp`,
          derecha: `${RUTA}/cenote-der.webp`,
        }}
      >
        <p className="text-sm">Une cada palabra en español con su par en maya</p>
        <p lang="yua" className="italic text-xs mt-1">Ts'aik u k'aaba' español yéetel u k'aaba' maya</p>
      </Encabezado>
      <Marcador
        etiqueta={`${intentos} intentos`}
        avance={encontradas.length / pares.length}
        contador={`${encontradas.length}/${pares.length} pares`}
        iconos={{ izquierda: `${RUTA}/icono-intentos.webp`, derecha: `${RUTA}/icono-pares.webp` }}
      />

      <img src={`${RUTA}/esquina-izq.webp`} alt="" className="hidden lg:block absolute left-0 bottom-0 w-64 pointer-events-none" />
      <img src={`${RUTA}/esquina-der.webp`} alt="" className="hidden lg:block absolute right-0 bottom-0 w-44 pointer-events-none" />

      {/* El tablero se achica para caber en la pantalla: 5 x 4 cartas en escritorio, 4 x 5 en el teléfono. */}
      <div className="relative w-full px-4 py-5 md:py-6 max-w-[max(22rem,min(52rem,calc((100dvh-22rem)*1.85)))]">
        <div className="grid grid-cols-4 md:grid-cols-5 gap-2 md:gap-3">
          {cartas.map((carta) => {
            const volteada = estaVolteada(carta);
            const encontrada = estaEncontrada(carta);
            return (
              <button
                key={carta.id}
                onClick={() => voltear(carta)}
                aria-label={volteada ? `${carta.texto} (${carta.tipo === "es" ? "español" : "maya"})` : "Carta boca abajo"}
                className={`aspect-[3/2] rounded-xl overflow-hidden flex flex-col items-center justify-center text-center px-1
                  transition duration-300 shadow-[0_3px_0_rgba(23,87,111,0.35)]
                  ${volteada
                    ? encontrada
                      ? "bg-ocre-claro border-2 border-ocre"
                      : "bg-piedra-clara border-2 border-azul-maya -translate-y-1"
                    : "hover:-translate-y-1"
                  }`}
              >
                {volteada ? (
                  <>
                    <span className="text-xl md:text-2xl leading-none">{carta.emoji}</span>
                    <span
                      lang={carta.tipo === "maya" ? "yua" : undefined}
                      className={`text-xs md:text-sm font-bold leading-tight mt-1 ${carta.tipo === "maya" ? "text-caoba" : "text-hilo"}`}
                    >
                      {carta.texto}
                    </span>
                    <span className="hidden sm:block text-[0.65rem] text-tinta">
                      {carta.tipo === "es" ? "Español" : "Maya"}
                    </span>
                  </>
                ) : (
                  <img src={`${RUTA}/carta-reverso.webp`} alt="" className="w-full h-full object-cover" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default conReinicio(MemoramaCenote);