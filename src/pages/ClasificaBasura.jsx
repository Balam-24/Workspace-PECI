import { useState } from "react";
import { barajar } from "../lib/azar";
import { conReinicio } from "../lib/conReinicio";
import { temas } from "../data/temas";
import Encabezado from "../components/juego/Encabezado";
import Marcador from "../components/juego/Marcador";
import PantallaFinal from "../components/juego/PantallaFinal";

const tema = temas.ambiente;

const todasLasBasuras = [
  { id: 1,  nombre: "Botella de plástico",  maya: "Botella plástico",   emoji: "🍶", tipo: "reciclable" },
  { id: 2,  nombre: "Cáscara de naranja",   maya: "Corteza ch'iich'",   emoji: "🍊", tipo: "organico" },
  { id: 3,  nombre: "Lata de refresco",     maya: "Lata k'aas",         emoji: "🥤", tipo: "reciclable" },
  { id: 4,  nombre: "Bolsa de papas",       maya: "Bolsa wa'",          emoji: "🛍️", tipo: "noreciclable" },
  { id: 5,  nombre: "Hoja de árbol",        maya: "Luum che'",          emoji: "🍂", tipo: "organico" },
  { id: 6,  nombre: "Pila usada",           maya: "Pila k'aas",         emoji: "🔋", tipo: "peligroso" },
  { id: 7,  nombre: "Periódico",            maya: "Hu'un",              emoji: "📰", tipo: "reciclable" },
  { id: 8,  nombre: "Resto de comida",      maya: "Ts'o'ok hanal",      emoji: "🍱", tipo: "organico" },
  { id: 9,  nombre: "Foco quemado",         maya: "Sak u'yik'al",       emoji: "💡", tipo: "peligroso" },
  { id: 10, nombre: "Cartón",               maya: "Cartón",             emoji: "📦", tipo: "reciclable" },
  { id: 11, nombre: "Colilla de cigarro",   maya: "K'aas",              emoji: "🚬", tipo: "noreciclable" },
  { id: 12, nombre: "Cáscara de plátano",   maya: "Corteza ha'as",      emoji: "🍌", tipo: "organico" },
  { id: 13, nombre: "Botella de vidrio",    maya: "Botella vidrio",     emoji: "🍾", tipo: "reciclable" },
  { id: 14, nombre: "Cáscara de mango",     maya: "Corteza maango",     emoji: "🥭", tipo: "organico" },
  { id: 15, nombre: "Jeringa usada",        maya: "K'aas ich'ak",       emoji: "💉", tipo: "peligroso" },
  { id: 16, nombre: "Bolsa de plástico",    maya: "Bolsa plástico",     emoji: "🛍️", tipo: "noreciclable" },
  { id: 17, nombre: "Lata de atún",         maya: "Lata kaay",          emoji: "🥫", tipo: "reciclable" },
  { id: 18, nombre: "Restos de verdura",    maya: "Ts'o'ok iib",        emoji: "🥦", tipo: "organico" },
  { id: 19, nombre: "Medicamento vencido",  maya: "K'aas ts'aak",       emoji: "💊", tipo: "peligroso" },
  { id: 20, nombre: "Unicel",               maya: "K'aas unicel",       emoji: "📫", tipo: "noreciclable" },
  { id: 21, nombre: "Revista",              maya: "Hu'un nojoch",       emoji: "📖", tipo: "reciclable" },
  { id: 22, nombre: "Cáscara de sandía",    maya: "Corteza chaak",      emoji: "🍉", tipo: "organico" },
  { id: 23, nombre: "Pintura vieja",        maya: "K'aas pintura",      emoji: "🪣", tipo: "peligroso" },
  { id: 24, nombre: "Popote de plástico",   maya: "K'aas popote",       emoji: "🥤", tipo: "noreciclable" },
];

const contenedores = [
  { tipo: "reciclable",   label: "Reciclable",   maya: "Páajtal u ts'o'ok", emoji: "♻️", color: "bg-blue-100 border-blue-400",   text: "text-blue-800",  glow: "hover:shadow-blue-300" },
  { tipo: "organico",     label: "Orgánico",     maya: "Yéetel k'áax",      emoji: "🌱", color: "bg-green-100 border-green-400", text: "text-green-800", glow: "hover:shadow-green-300" },
  { tipo: "noreciclable", label: "No reciclable",maya: "Ma' páajtal",       emoji: "🗑️", color: "bg-gray-100 border-gray-400",   text: "text-gray-800",  glow: "hover:shadow-gray-300" },
  { tipo: "peligroso",    label: "Peligroso",    maya: "K'aas",             emoji: "☣️", color: "bg-red-100 border-red-400",     text: "text-red-800",   glow: "hover:shadow-red-300" },
];

function ClasificaBasura({ reiniciar }) {
  const [basuras] = useState(() => barajar(todasLasBasuras).slice(0, 12));

  const [actual, setActual] = useState(0);
  const [puntaje, setPuntaje] = useState(0);
  const [respuesta, setRespuesta] = useState(null);
  const [terminado, setTerminado] = useState(false);
  const [shake, setShake] = useState(false);

  const item = basuras[actual];

  const clasificar = (tipo) => {
    if (respuesta) return;
    if (tipo === item.tipo) {
      setRespuesta("correcto");
      setPuntaje(p => p + 10);
    } else {
      setRespuesta("incorrecto");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
    setTimeout(() => {
      setRespuesta(null);
      if (actual + 1 >= basuras.length) {
        setTerminado(true);
      } else {
        setActual(a => a + 1);
      }
    }, 1200);
  };

  const porcentaje = Math.round((puntaje / (basuras.length * 10)) * 100);

  if (terminado) {
    return (
      <PantallaFinal
        tema={tema}
        titulo="¡Juego terminado!"
        maya="Ts'o'ok le báaxal"
        puntos={puntaje}
        porcentaje={porcentaje}
        icono="🌿"
        reflexion={(p) =>
          p >= 80
            ? "¡Excelente! Clasificar la basura correctamente reduce la contaminación y protege los cenotes y la selva maya."
            : p >= 50
            ? "¡Buen intento! Recuerda que separar la basura es clave para cuidar el medio ambiente."
            : "¡No te rindas! La naturaleza maya necesita tu ayuda. ¡Inténtalo de nuevo!"
        }
        reflexionMaya={porcentaje >= 80
          ? "Jach ma'alob! U ts'a'abal ma'alob sojol ku xu'ulsik le contaminación."
          : "Ko'ox kanik u kúuchil le lu'um"}
        onReiniciar={reiniciar}
        enlaces={[{ to: "/medio-ambiente", texto: "Volver" }]}
      />
    );
  }

  return (
    <main className={`min-h-screen flex flex-col items-center ${tema.pagina}`}>
      <Encabezado tema={tema} volver="/medio-ambiente" titulo="♻️ Clasifica la Basura" maya="Ts'o'ok u páajtal le basura" />
      <Marcador tema={tema} puntos={puntaje} avance={actual / basuras.length} contador={`📦 ${actual + 1}/${basuras.length}`} />

      <div className="p-6 flex flex-col items-center w-full max-w-2xl">

        {/* Tarjeta del item */}
        <div className={`bg-white rounded-[35px] shadow-2xl p-10 mb-6 text-center w-full transition-all duration-300
          ${respuesta === "correcto" ? "bg-green-50 scale-105 shadow-green-200" : ""}
          ${respuesta === "incorrecto" ? "bg-red-50 shadow-red-200" : ""}
          ${shake ? "animate-bounce" : ""}
          relative overflow-hidden
        `}>
          <div className="absolute top-3 right-3 text-4xl opacity-10">🌿</div>
          <div className="text-9xl mb-4 drop-shadow">{item.emoji}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">{item.nombre}</h2>
          <p className="italic text-[#A98467] text-sm">{item.maya}</p>
          {respuesta && (
            <div className={`mt-4 text-2xl font-bold ${respuesta === "correcto" ? "text-green-600" : "text-red-500"}`}>
              {respuesta === "correcto" ? "✅ ¡Correcto!" : "❌ ¡Inténtalo!"}
            </div>
          )}
        </div>

        {/* Instrucción */}
        <p className="text-green-900 font-bold mb-5 text-center text-lg">
          ¿Dónde va? <span className="italic text-[#A98467] font-normal">— Tu'ux ku bin?</span>
        </p>

        {/* Contenedores */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {contenedores.map((c) => (
            <button
              key={c.tipo}
              onClick={() => clasificar(c.tipo)}
              className={`${c.color} ${c.text} ${c.glow} border-2 rounded-[25px] p-5 text-center font-bold hover:scale-105 transition duration-200 shadow-lg hover:shadow-xl`}
            >
              <div className="text-4xl mb-2">{c.emoji}</div>
              <div className="text-lg">{c.label}</div>
              <div className="text-xs italic opacity-70 mt-1">{c.maya}</div>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

export default conReinicio(ClasificaBasura);
 