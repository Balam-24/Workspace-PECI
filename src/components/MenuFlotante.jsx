import { useState } from "react";
import { Link } from "react-router-dom";
import { palabras } from "../data/vocabulario";
import { pronunciar } from "../lib/voz";

const juegos = [
  { nombre: "Clasifica la Basura", emoji: "♻️", ruta: "/game/reciclaje" },
  { nombre: "Salva el Cenote", emoji: "💧", ruta: "/game/cenote/arrastra" },
  { nombre: "Memorama Cenote", emoji: "🃏", ruta: "/game/cenote/memorama" },
  { nombre: "Mapa de la Selva", emoji: "🗺️", ruta: "/game/arbol/mapa" },
  { nombre: "Trivia de la Selva", emoji: "❓", ruta: "/game/arbol/trivia" },
  { nombre: "Memorama Maya", emoji: "🌿", ruta: "/game/cenote/memorama" },
];

const lecturaMaya = palabras(
  "Bienvenido", "Agua", "Árbol", "Jaguar", "Tierra", "Sol",
  "Luna", "Maíz", "Cenote", "Selva", "Flor", "Pez",
);

export default function MenuFlotante() {
  const [abierto, setAbierto] = useState(false);
  const [tab, setTab] = useState("juegos");
  const [mensajes, setMensajes] = useState([
    { rol: "asistente", texto: "¡Hola! Soy Balam 🐆 Tu guía maya. La IA estará disponible próximamente." }
  ]);
  const [input, setInput] = useState("");

  const enviar = async () => {
    if (!input.trim()) return;
    setMensajes(prev => [...prev, { rol: "usuario", texto: input }]);
    setInput("");
    setMensajes(prev => [...prev, { rol: "asistente", texto: "La IA estará disponible próximamente 🐆" }]);
  };

  return (
    <>
      {abierto && (
        <div className="fixed bottom-24 right-4 z-50 w-80 md:w-96 bg-white rounded-2xl border-2 border-ocre overflow-hidden">
          <div className="bg-hilo px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🐆</span>
              <div>
                <p className="text-white font-bold text-sm">MayaPlay</p>
                <p className="text-ocre text-xs italic">Ko'ox kanik — Vamos a aprender</p>
              </div>
            </div>
            <button onClick={() => setAbierto(false)} className="text-white text-xl font-bold hover:text-red-300 transition">✕</button>
          </div>

          <div className="flex border-b border-hilo/20">
            {[
              { id: "juegos", label: "Juegos" },
              { id: "ia", label: "IA Maya" },
              { id: "maya", label: "Lectura" },
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 py-2 text-xs font-bold transition ${
                  tab === t.id ? "bg-ocre text-hilo" : "bg-piedra-clara text-tinta hover:bg-piedra"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="h-80 overflow-y-auto">
            {tab === "juegos" && (
              <div className="p-4 grid grid-cols-2 gap-3">
                {juegos.map((j, i) => (
                  <Link
                    key={i}
                    to={j.ruta}
                    onClick={() => setAbierto(false)}
                    className="bg-piedra rounded-2xl p-3 text-center hover:bg-ocre transition duration-200"
                  >
                    <div className="text-3xl mb-1">{j.emoji}</div>
                    <p className="text-xs font-bold text-hilo">{j.nombre}</p>
                  </Link>
                ))}
              </div>
            )}

            {tab === "ia" && (
              <div className="flex flex-col h-full">
                <div className="flex-1 p-3 overflow-y-auto space-y-2" style={{maxHeight: "220px"}}>
                  {mensajes.map((m, i) => (
                    <div key={i} className={`flex ${m.rol === "usuario" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                        m.rol === "usuario"
                          ? "bg-jade text-white rounded-br-none"
                          : "bg-piedra text-hilo rounded-bl-none"
                      }`}>
                        {m.rol === "asistente" && <span className="mr-1">🐆</span>}
                        {m.texto}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t flex gap-2">
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && enviar()}
                    placeholder="Pregunta algo en maya..."
                    className="flex-1 text-xs border border-hilo/20 rounded-xl px-3 py-2 focus:outline-none focus:border-jade"
                  />
                  <button
                    onClick={enviar}
                    className="bg-jade text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-hilo transition"
                  >
                    ➤
                  </button>
                </div>
              </div>
            )}

            {tab === "maya" && (
              <div className="p-4 space-y-2">
                <p className="text-xs text-tinta italic text-center mb-3">Toca una palabra para escucharla</p>
                {lecturaMaya.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => pronunciar(p.maya)}
                    className="w-full flex justify-between items-center bg-piedra rounded-2xl px-4 py-2 hover:bg-ocre transition duration-200"
                  >
                    <div className="text-left">
                      <p className="text-sm font-bold text-hilo">{p.maya}</p>
                      <p className="text-xs text-caoba italic">{p.pronunciacion}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-tinta">{p.es}</p>
                      <span className="text-lg">🔊</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <button
        onClick={() => setAbierto(!abierto)}
        className="fixed bottom-4 right-4 z-50 w-16 h-16 bg-hilo rounded-full flex items-center justify-center transition duration-300 border-4 border-ocre"
      >
        <span className="text-3xl">{abierto ? "✕" : "🐆"}</span>
      </button>
    </>
  );
}