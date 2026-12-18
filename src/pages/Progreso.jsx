import { useAuth } from "../contexto/AuthContexto";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import Friso from "../components/puuc/Friso";
import Motivo from "../components/bordado/Motivo";

export default function Progreso() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const juegos = [
    { nombre: "Clasifica la Basura", motivo: "greca", ruta: "/game/reciclaje", tema: "tema-ambiente" },
    { nombre: "Salva el Cenote", motivo: "gota", ruta: "/game/cenote/arrastra", tema: "tema-cenote" },
    { nombre: "Memorama del Cenote", motivo: "rombo", ruta: "/game/cenote/memorama", tema: "tema-cenote" },
    { nombre: "Mapa de la Selva", motivo: "estrella", ruta: "/game/arbol/mapa", tema: "tema-selva" },
    { nombre: "Trivia de la Selva", motivo: "arbol", ruta: "/game/arbol/trivia", tema: "tema-selva" },
  ];

  return (
    <main className="min-h-screen bg-selva">
      <header className="bg-selva-oscura text-piedra px-6 pt-5 pb-8">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="text-piedra/80 hover:text-piedra hover:underline underline-offset-4">
            ← Volver al inicio
          </Link>
          <div className="flex items-center gap-5 mt-6">
            {usuario.photoURL ? (
              <img src={usuario.photoURL} alt="" className="w-20 h-20 rounded-full border-4 border-ocre" />
            ) : (
              <div
                aria-hidden="true"
                className="w-20 h-20 rounded-full border-4 border-ocre bg-caoba text-piedra font-titulo text-3xl font-extrabold flex items-center justify-center"
              >
                {(usuario.displayName || usuario.email || "?").charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h1 className="text-3xl font-extrabold">{usuario.displayName}</h1>
              <p className="text-piedra/75 text-sm">{usuario.email}</p>
              <p lang="yua" className="italic text-ocre text-sm mt-1">Ko'ox kanik — ¡Vamos a aprender!</p>
            </div>
          </div>
        </div>
      </header>
      <Friso alto={72} />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <dl className="grid grid-cols-3 gap-4 mb-10">
          {["Juegos completados", "Puntos totales", "Logros"].map((etiqueta) => (
            <div key={etiqueta} className="bg-piedra border-[2.5px] border-hilo rounded-xl p-5 text-center">
              <dd className="font-titulo text-4xl font-extrabold">0</dd>
              <dt className="text-tinta text-sm mt-1">{etiqueta}</dt>
            </div>
          ))}
        </dl>

        <h2 className="text-2xl font-extrabold mb-4 text-piedra">Mis juegos</h2>
        <ul className="grid md:grid-cols-2 gap-3 mb-10">
          {juegos.map((j) => (
            <li key={j.ruta} className={j.tema}>
              <Link
                to={j.ruta}
                className="bg-piedra border-[2.5px] border-hilo rounded-xl p-4 flex items-center gap-4 hover:bg-piedra-clara transition"
              >
                <span className="bg-(--hilo) rounded-lg p-1.5 shrink-0"><Motivo nombre={j.motivo} color="var(--sobre-hilo)" tamano={32} /></span>
                <div>
                  <p className="font-bold">{j.nombre}</p>
                  <p className="text-sm text-tinta">Sin jugar aún</p>
                </div>
                <span className="ml-auto" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>

        <button
          onClick={cerrarSesion}
          className="w-full bg-piedra border-[2.5px] border-caoba text-caoba py-3 rounded-xl font-bold hover:bg-caoba hover:text-piedra transition"
        >
          Cerrar sesión
        </button>
      </div>
    </main>
  );
}
