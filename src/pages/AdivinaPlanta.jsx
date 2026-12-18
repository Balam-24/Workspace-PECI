import { useState } from "react";
import { barajar } from "../lib/azar";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";

const tema = temas.milpa;

const plantas = [
  {
    nombre: "Maíz",
    maya: "Ixi'im",
    emoji: "🌽",
    pistas: [
      { es: "Es el cultivo más sagrado para los mayas", maya: "Leti' u yuum u paak'al maaya'ob" },
      { es: "De él se hacen tortillas y tamales", maya: "Ti' ku beetik waaj yéetel pibiwaaj" },
      { es: "Crece alto y tiene mazorcas amarillas", maya: "Ku kaajal nohoch yéetel ixi'im k'an" },
    ],
    opciones: ["Maíz / Ixi'im", "Frijol / Iib", "Calabaza / K'uum", "Chile / Iik"],
    correcto: "Maíz / Ixi'im",
  },
  {
    nombre: "Frijol",
    maya: "Iib",
    emoji: "🫘",
    pistas: [
      { es: "Se trepa por las plantas de maíz", maya: "Ku xíimbal yok'ol le ixi'im" },
      { es: "Es redondo y pequeño", maya: "Boolon yéetel chik'an" },
      { es: "Da mucha proteína a la dieta maya", maya: "Ku ts'aik nojoch fuerza ti' k nak'" },
    ],
    opciones: ["Maíz / Ixi'im", "Frijol / Iib", "Chaya / Chaay", "Camote / Iis"],
    correcto: "Frijol / Iib",
  },
  {
    nombre: "Calabaza",
    maya: "K'uum",
    emoji: "🎃",
    pistas: [
      { es: "Crece en el suelo y cubre la tierra", maya: "Ku kaajal yok'ol lu'um yéetel ku taapal" },
      { es: "Sus semillas se comen tostadas", maya: "U pepen ku jaantal bus" },
      { es: "Es grande, redonda y naranja o verde", maya: "Nohoch, boolon yéetel chak o ya'ax" },
    ],
    opciones: ["Calabaza / K'uum", "Maíz / Ixi'im", "Chile / Iik", "Jícama / Chiikam"],
    correcto: "Calabaza / K'uum",
  },
  {
    nombre: "Chile",
    maya: "Iik",
    emoji: "🌶️",
    pistas: [
      { es: "Es picante y da sabor a la comida", maya: "Chowak yéetel ku ts'aik sabor ti' hanal" },
      { es: "Los mayas lo usan en casi todos sus platillos", maya: "Le maaya'ob ku kaxtik ich amal hanal" },
      { es: "Es rojo, verde o amarillo", maya: "Chak, ya'ax wáaj k'an" },
    ],
    opciones: ["Frijol / Iib", "Chile / Iik", "Calabaza / K'uum", "Chaya / Chaay"],
    correcto: "Chile / Iik",
  },
  {
    nombre: "Chaya",
    maya: "Chaay",
    emoji: "🌿",
    pistas: [
      { es: "Es una planta medicinal muy usada en Yucatán", maya: "Jump'éel paak'al ts'aak ku kaxtikil tu Yucatán" },
      { es: "Sus hojas se comen cocidas", maya: "U le'il ku jaantal ts'o'ok u k'aak'" },
      { es: "Tiene más hierro que la espinaca", maya: "Yaan u mas hierro ichil espinaca" },
    ],
    opciones: ["Chaya / Chaay", "Maíz / Ixi'im", "Frijol / Iib", "Calabaza / K'uum"],
    correcto: "Chaya / Chaay",
  },
  {
    nombre: "Camote",
    maya: "Iis",
    emoji: "🍠",
    pistas: [
      { es: "Crece bajo la tierra", maya: "Ku kaajal yok'ol lu'um" },
      { es: "Es dulce y de color morado o naranja", maya: "Ch'uhuk yéetel ek'chak wáaj chak" },
      { es: "Se come asado o en atole", maya: "Ku jaantal bus wáaj ich atole" },
    ],
    opciones: ["Chile / Iik", "Camote / Iis", "Chaya / Chaay", "Maíz / Ixi'im"],
    correcto: "Camote / Iis",
  },
  {
    nombre: "Jícama",
    maya: "Chiikam",
    emoji: "🥔",
    pistas: [
      { es: "Es redonda y crece bajo la tierra", maya: "Boolon yéetel ku kaajal yok'ol lu'um" },
      { es: "Por dentro es blanca y crujiente", maya: "Ich u sak yéetel chowak" },
      { es: "Se come fresca con limón y chile", maya: "Ku jaantal k'as yéetel limon yéetel iik" },
    ],
    opciones: ["Jícama / Chiikam", "Camote / Iis", "Frijol / Iib", "Chile / Iik"],
    correcto: "Jícama / Chiikam",
  },
  {
    nombre: "Achiote",
    maya: "Kuxub",
    emoji: "🌺",
    pistas: [
      { es: "Da un color rojo a la comida", maya: "Ku ts'aik chak u beh ti' hanal" },
      { es: "Se usa para marinar carnes como el cochinita pibil", maya: "Ku kaxtikil tu cochinita pibil" },
      { es: "Sus semillas son rojas y pequeñas", maya: "U pepen chak yéetel chik'an" },
    ],
    opciones: ["Chaya / Chaay", "Achiote / Kuxub", "Calabaza / K'uum", "Maíz / Ixi'im"],
    correcto: "Achiote / Kuxub",
  },
];

function AdivinaPlanta({ reiniciar }) {
  const [plantasMezcladas] = useState(() => barajar(plantas));
  const [actual, setActual] = useState(0);
  const [pistaActual, setPistaActual] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [puntaje, setPuntaje] = useState(0);
  const [terminado, setTerminado] = useState(false);

  const planta = plantasMezcladas[actual];

  const responder = (opcion) => {
    if (seleccion) return;
    setSeleccion(opcion);
    if (opcion === planta.correcto) {
      setPuntaje(p => p + (pistaActual === 0 ? 30 : pistaActual === 1 ? 20 : 10));
    }
    setTimeout(() => {
      setSeleccion(null);
      setPistaActual(0);
      if (actual + 1 >= plantasMezcladas.length) setTerminado(true);
      else setActual(a => a + 1);
    }, 1200);
  };

  const porcentaje = Math.round((puntaje / (plantasMezcladas.length * 30)) * 100);

  if (terminado) {
    return (
      <PantallaFinal
        tema={tema}
        titulo="¡Juego terminado!"
        maya="Ts'o'ok le báaxal"
        puntos={puntaje}
        porcentaje={porcentaje}
        icono="🌽"
        reflexion={(p) =>
          p >= 80
            ? "¡Excelente! La milpa maya es un sistema de cultivo sabio que ha alimentado a nuestro pueblo por miles de años."
            : p >= 50
            ? "¡Buen intento! Las plantas de la milpa son fundamentales para la cultura maya."
            : "¡No te rindas! La milpa es la base de la alimentación maya. ¡Inténtalo de nuevo!"
        }
        reflexionMaya="Le kool maya u yuum u hanal k kaajal — La milpa maya es el corazón de nuestra alimentación"
        onReiniciar={reiniciar}
        enlaces={[{ to: "/game/milpa", texto: "Volver" }]}
      />
    );
  }

  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/game/milpa" titulo="🎴 Adivina la Planta" maya="Na'at le paak'al" />
      <Marcador tema={tema} puntos={puntaje} avance={actual / plantasMezcladas.length} contador={`${actual + 1}/${plantasMezcladas.length}`} />

      <div className="p-6 flex flex-col items-center w-full max-w-2xl">

        {/* Pistas */}
        <div className="bg-white rounded-[35px] shadow-2xl p-8 mb-6 w-full">
          <p className="text-center text-yellow-700 font-bold mb-4">
            🔍 Pista {pistaActual + 1} de {planta.pistas.length}
          </p>
          <p className="text-xl text-center text-gray-800 font-medium mb-2">
            "{planta.pistas[pistaActual].es}"
          </p>
          <p className="text-sm italic text-center text-[#A98467] mb-6">
            "{planta.pistas[pistaActual].maya}"
          </p>
          {pistaActual < planta.pistas.length - 1 && (
            <button
              onClick={() => setPistaActual(p => p + 1)}
              className="w-full bg-yellow-50 text-yellow-700 border-2 border-yellow-200 py-2 rounded-2xl font-bold hover:bg-yellow-100 transition text-sm"
            >
              Ver otra pista (-10 pts) — Kaxtik jump'éel yaan (-10 pts)
            </button>
          )}
        </div>

        {/* Instrucción */}
        <p className="text-yellow-800 font-bold mb-1 text-center text-lg">
          ¿Qué planta es?
        </p>
        <p className="italic text-[#A98467] text-sm mb-5 text-center">
          Ba'ax paak'al lelo'?
        </p>

        {/* Opciones */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {planta.opciones.map((opcion, i) => (
            <button
              key={i}
              onClick={() => responder(opcion)}
              className={`p-5 rounded-2xl font-bold text-sm border-2 transition duration-200
                ${seleccion === null
                  ? "bg-white border-yellow-200 hover:bg-yellow-50 hover:scale-105"
                  : opcion === planta.correcto
                    ? "bg-green-100 border-green-500 text-green-800"
                    : seleccion === opcion
                      ? "bg-red-100 border-red-400 text-red-700"
                      : "bg-gray-50 border-gray-200 opacity-50"}
              `}
            >
              {opcion}
            </button>
          ))}
        </div>

        {seleccion && (
          <p className={`mt-4 text-xl font-bold ${seleccion === planta.correcto ? "text-green-600" : "text-red-500"}`}>
            {seleccion === planta.correcto
              ? "✅ ¡Correcto! — Jach ma'alob!"
              : `❌ Era: ${planta.nombre} / ${planta.maya} — Ma' leti' — Leti' le ${planta.nombre} / ${planta.maya}`}
          </p>
        )}
      </div>
    </main>
  );
}

export default conReinicio(AdivinaPlanta);
