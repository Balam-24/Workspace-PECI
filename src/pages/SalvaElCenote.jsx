import { useState } from "react";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";

const tema = temas.cenote;

const acciones = [
  { id: 1,  texto: "Tirar basura al cenote",        maya: "Ts'aik sóolel ich ts'ono'ot",      tipo: "mala" },
  { id: 2,  texto: "Usar bloqueador biodegradable",  maya: "Káax bloqueador biodegradable",    tipo: "buena" },
  { id: 3,  texto: "No tirar químicos al agua",      maya: "Ma' ts'aik químicos ich ja'",      tipo: "buena" },
  { id: 4,  texto: "Verter aceite en el cenote",     maya: "Ts'aik aceite ich ts'ono'ot",      tipo: "mala" },
  { id: 5,  texto: "Recoger basura alrededor",       maya: "Meyaj u líik'il sóolel",           tipo: "buena" },
  { id: 6,  texto: "Lavar ropa en el cenote",        maya: "Ch'a'aik nook' ich ts'ono'ot",     tipo: "mala" },
  { id: 7,  texto: "Respetar los animales del agua", maya: "Yéetel u ba'alche' ich ja'",       tipo: "buena" },
  { id: 8,  texto: "Meter comida al cenote",         maya: "Ts'aik hanal ich ts'ono'ot",       tipo: "mala" },
  { id: 9,  texto: "Visitar con guía local",         maya: "Xíimbal yéetel guía local",        tipo: "buena" },
  { id: 10, texto: "Contaminar el agua subterránea", maya: "K'aas u ts'o'ok u ja' yok'ol kab", tipo: "mala" },
];

const LADOS = [
  { tipo: "buena", titulo: "✅ Buena acción", maya: "Ts'aik wáaj ku yáantik", caja: "border-green-400 bg-green-50", texto: "text-green-700", ficha: "bg-green-200 text-green-800" },
  { tipo: "mala", titulo: "❌ Mala acción", maya: "Ts'aik wáaj ku k'aasik", caja: "border-red-400 bg-red-50", texto: "text-red-700", ficha: "bg-red-200 text-red-800" },
];

function SalvaElCenote({ reiniciar }) {
  const [clasificadas, setClasificadas] = useState([]);
  const [elegida, setElegida] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [puntaje, setPuntaje] = useState(0);

  const pendientes = acciones.filter(a => !clasificadas.some(c => c.id === a.id));
  const terminado = clasificadas.length === acciones.length && !feedback;

  // Primero se toca una acción y después el lado donde va.
  const colocar = (tipo) => {
    if (!elegida || feedback) return;
    const correcto = elegida.tipo === tipo;
    setFeedback({ id: elegida.id, correcto });
    if (correcto) setPuntaje(p => p + 10);
    setClasificadas(prev => [...prev, elegida]);
    setElegida(null);
    setTimeout(() => setFeedback(null), 900);
  };

  const porcentaje = Math.round((puntaje / (acciones.length * 10)) * 100);

  if (terminado) {
    return (
      <PantallaFinal
        tema={tema}
        titulo="¡Cenote salvado!"
        maya="Ts'o'ok le báaxal"
        puntos={puntaje}
        porcentaje={porcentaje}
        icono="💧"
        reflexion={(p) =>
          p >= 80
            ? "¡Eres un guardián del cenote! Los cenotes son el corazón del mundo maya. Cada acción que tomamos cerca de ellos puede protegerlos o dañarlos para siempre."
            : p >= 50
            ? "Vas por buen camino. Recuerda que los cenotes tardaron miles de años en formarse. Cuidarlos es respetar la historia y el futuro de nuestra tierra."
            : "¡No te rindas! Los cenotes necesitan tu ayuda. Aprender qué los daña es el primer paso para protegerlos."
        }
        reflexionMaya="Le ts'ono'ot u puksi'ik'al u lu'um maya — El cenote es el corazón de la tierra maya"
        onReiniciar={reiniciar}
        enlaces={[
          { to: "/game/cenote/memorama", texto: "Jugar Memorama 🃏" },
          { to: "/game/cenote", texto: "Volver" },
        ]}
      />
    );
  }

  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/game/cenote" titulo="💧 Salva el Cenote" maya="Taakpajal le ts'ono'ot" />
      <Marcador
        tema={tema}
        puntos={puntaje}
        avance={clasificadas.length / acciones.length}
        contador={`${clasificadas.length}/${acciones.length}`}
      />

      <div className="p-6 flex flex-col items-center w-full max-w-3xl">
        <p className="text-blue-900 font-bold mb-8 text-center text-lg">
          {elegida
            ? `Ahora toca el lado donde va: “${elegida.texto}”`
            : "Toca una acción y luego el lado donde va"}
        </p>

        <div className="grid grid-cols-2 gap-4 md:gap-6 w-full mb-8">
          {LADOS.map((lado) => (
            <button
              key={lado.tipo}
              onClick={() => colocar(lado.tipo)}
              disabled={!elegida}
              className={`min-h-[220px] rounded-3xl border-4 border-dashed p-4 text-left transition duration-300 ${lado.caja}
                ${elegida ? "scale-[1.02] shadow-xl cursor-pointer" : "cursor-default"}`}
            >
              <span className={`block text-xl font-bold text-center mb-1 ${lado.texto}`}>{lado.titulo}</span>
              <span className={`block text-xs italic text-center mb-4 ${lado.texto}`}>{lado.maya}</span>
              <span className="flex flex-wrap gap-2 justify-center">
                {clasificadas
                  .filter(c => c.tipo === lado.tipo)
                  .map(c => (
                    <span
                      key={c.id}
                      className={`px-3 py-1 rounded-xl text-sm font-medium ${lado.ficha}
                        ${feedback?.id === c.id ? (feedback.correcto ? "ring-4 ring-green-500" : "ring-4 ring-red-500") : ""}`}
                    >
                      {c.texto}
                    </span>
                  ))}
              </span>
            </button>
          ))}
        </div>

        {feedback && (
          <p role="status" className={`mb-6 text-xl font-bold ${feedback.correcto ? "text-green-700" : "text-red-700"}`}>
            {feedback.correcto ? "✅ ¡Correcto! — Jach ma'alob!" : "❌ Esa acción iba del otro lado"}
          </p>
        )}

        <p className="text-blue-900 font-bold mb-4 text-center">Acciones para clasificar:</p>
        <div className="flex flex-wrap gap-4 justify-center">
          {pendientes.map((accion) => (
            <button
              key={accion.id}
              onClick={() => setElegida(accion)}
              aria-pressed={elegida?.id === accion.id}
              className={`bg-white rounded-2xl px-5 py-4 shadow-lg transition duration-200 text-center max-w-[180px] border-2
                ${elegida?.id === accion.id ? "border-blue-600 ring-4 ring-blue-300 scale-105" : "border-blue-200 hover:scale-105"}`}
            >
              <span className="block font-bold text-gray-800 text-sm">{accion.texto}</span>
              <span className="block text-xs italic text-[#A98467] mt-1">{accion.maya}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

export default conReinicio(SalvaElCenote);
