import { useState } from "react";
import { barajar } from "../lib/azar";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";

const tema = temas.milpa;

const plantasMilpa = [
  { id: 1, nombre: "Maíz", maya: "Ixi'im", emoji: "🌽", lugar: "centro" },
  { id: 2, nombre: "Frijol", maya: "Iib", emoji: "🫘", lugar: "alrededor" },
  { id: 3, nombre: "Calabaza", maya: "K'uum", emoji: "🎃", lugar: "suelo" },
  { id: 4, nombre: "Chile", maya: "Iik", emoji: "🌶️", lugar: "orilla" },
];

const zonasMilpa = [
  { id: "centro", label: "Centro", maya: "Nohol", descripcion: "Planta alta que da sombra", descripcionMaya: "Paak'al nohoch ku ts'aik yiik'al", plantaCorrecta: 1, color: "bg-yellow-100 border-yellow-400" },
  { id: "alrededor", label: "Alrededor del maíz", maya: "Peek' ixi'im", descripcion: "Se trepa por las plantas altas", descripcionMaya: "Ku xíimbal yok'ol le nohoch paak'alo'ob", plantaCorrecta: 2, color: "bg-green-100 border-green-400" },
  { id: "suelo", label: "En el suelo", maya: "Yok'ol lu'um", descripcion: "Cubre la tierra y la protege", descripcionMaya: "Ku taapal le lu'um yéetel ku kanáantik", plantaCorrecta: 3, color: "bg-lime-100 border-lime-400" },
  { id: "orilla", label: "En la orilla", maya: "Tu k'ante'", descripcion: "Protege los bordes de la milpa", descripcionMaya: "Ku kanáantik u nojol le kool", plantaCorrecta: 4, color: "bg-red-100 border-red-400" },
];

function ConstruyeMilpa({ reiniciar }) {
  const [plantas] = useState(() => barajar(plantasMilpa));
  const [elegida, setElegida] = useState(null);
  const [colocadas, setColocadas] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [puntaje, setPuntaje] = useState(0);

  const pendientes = plantas.filter(p => !Object.values(colocadas).some(c => c.id === p.id));
  const terminado = Object.keys(colocadas).length === zonasMilpa.length && !feedback;

  // Primero se toca una planta y después la zona de la milpa donde va.
  const colocar = (zona) => {
    if (!elegida || feedback || colocadas[zona.id]) return;
    const correcto = elegida.lugar === zona.id;
    setFeedback({ zonaId: zona.id, correcto });
    if (correcto) {
      setPuntaje(p => p + 20);
      setColocadas(prev => ({ ...prev, [zona.id]: elegida }));
      setElegida(null);
    }
    setTimeout(() => setFeedback(null), 1000);
  };

  if (terminado) {
    return (
      <PantallaFinal
        tema={tema}
        titulo="¡Milpa completa!"
        maya="Ts'o'ok le kool — ¡Terminaste!"
        puntos={puntaje}
        icono="🌽"
        reflexion="¡Construiste una milpa maya! La milpa es sabia: cada planta ayuda a las demás. El maíz da soporte al frijol, el frijol da nutrientes a la tierra y la calabaza cubre el suelo para mantener la humedad."
        reflexionMaya="Le kool maya u na'atil k nool — La milpa maya es la sabiduría de nuestros abuelos"
        onReiniciar={reiniciar}
        enlaces={[{ to: "/game/milpa", texto: "Volver" }]}
      />
    );
  }

  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/game/milpa" titulo="🌽 Construye tu Milpa" maya="Pak' le kool" />
      <Marcador tema={tema} puntos={puntaje} contador={`${Object.keys(colocadas).length}/${zonasMilpa.length} zonas`} />

      <div className="p-6 w-full max-w-3xl">
        <p className="text-center text-yellow-800 font-bold mb-8">
          {elegida
            ? `Ahora toca la zona donde va: ${elegida.emoji} ${elegida.nombre}`
            : "Toca una planta y luego la zona de la milpa donde va"}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {zonasMilpa.map((zona) => {
            const planta = colocadas[zona.id];
            const fb = feedback?.zonaId === zona.id ? feedback : null;
            return (
              <button
                key={zona.id}
                onClick={() => colocar(zona)}
                disabled={!elegida || !!planta}
                className={`${zona.color} border-2 rounded-3xl p-5 min-h-[160px] text-left transition duration-300
                  ${elegida && !planta ? "scale-[1.02] shadow-xl" : ""}
                  ${fb ? (fb.correcto ? "bg-green-200 border-green-500" : "bg-red-100 border-red-400") : ""}`}
              >
                <span className="block font-bold text-gray-800 mb-1">{zona.label}</span>
                <span className="block text-xs italic text-[#A98467] mb-1">{zona.maya}</span>
                <span className="block text-xs text-gray-600 mb-1">{zona.descripcion}</span>
                <span className="block text-xs italic text-[#A98467] mb-3">{zona.descripcionMaya}</span>
                {planta && (
                  <span className="block bg-white rounded-2xl p-2 text-center">
                    <span className="block text-3xl">{planta.emoji}</span>
                    <span className="block text-xs font-bold text-gray-700">{planta.nombre}</span>
                    <span className="block text-xs italic text-[#A98467]">{planta.maya}</span>
                  </span>
                )}
                {fb && (
                  <span role="status" className={`block text-center font-bold text-sm mt-1 ${fb.correcto ? "text-green-700" : "text-red-700"}`}>
                    {fb.correcto ? "✅ ¡Correcto! — Jach ma'alob!" : "❌ Aquí no va. ¡Prueba otra zona!"}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="text-center text-yellow-800 font-bold mb-1">Plantas disponibles</p>
        <p className="text-center italic text-[#A98467] text-sm mb-4">Le paak'alo'ob yaan — Las plantas disponibles</p>
        <div className="flex flex-wrap gap-4 justify-center">
          {pendientes.map((planta) => (
            <button
              key={planta.id}
              onClick={() => setElegida(planta)}
              aria-pressed={elegida?.id === planta.id}
              className={`bg-white rounded-2xl px-5 py-4 shadow-lg transition duration-200 text-center border-2
                ${elegida?.id === planta.id ? "border-yellow-600 ring-4 ring-yellow-300 scale-105" : "border-yellow-200 hover:scale-105"}`}
            >
              <span className="block text-4xl mb-1">{planta.emoji}</span>
              <span className="block font-bold text-gray-800 text-sm">{planta.nombre}</span>
              <span className="block text-xs italic text-[#A98467]">{planta.maya}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

export default conReinicio(ConstruyeMilpa);
