import { useEffect, useState } from "react";
import { useAuth } from "../contexto/AuthContexto";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import Friso from "../components/puuc/Friso";
import Motivo from "../components/bordado/Motivo";
import { juegos } from "../data/juegos";
import { logros } from "../data/logros";
import { leerProgreso } from "../lib/progreso";

// Texto corto con lo mejor que ha hecho el niño en un juego.
function resumen(r) {
  if (!r?.veces) return "Sin jugar aún";
  const mejor = r.mejorPorcentaje != null ? `Mejor: ${r.mejorPorcentaje}%` : r.mejorPuntos != null ? `Mejor: ${r.mejorPuntos} pts` : "Completado";
  return `${mejor}. Jugado ${r.veces} ${r.veces === 1 ? "vez" : "veces"}.`;
}

export default function Progreso() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await signOut(auth);
    navigate("/login");
  };

  // null mientras carga; "error" si Firestore no responde.
  const [progreso, setProgreso] = useState(null);
  useEffect(() => {
    leerProgreso(usuario.uid)
      .then(setProgreso)
      .catch((e) => {
        console.warn("No se pudo leer el progreso", e);
        setProgreso("error");
      });
  }, [usuario.uid]);

  const p = progreso && progreso !== "error" ? progreso : {};
  const completados = juegos.filter((j) => p[j.id]?.veces).length;
  const puntos = juegos.reduce((total, j) => total + (p[j.id]?.mejorPuntos ?? 0), 0);
  const ganados = logros.filter((l) => l.cumple(p));
  const cifras = [
    [`${completados} de ${juegos.length}`, "Juegos completados"],
    [puntos, "Puntos (mejor de cada juego)"],
    [`${ganados.length} de ${logros.length}`, "Logros"],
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
        {progreso === null && <p role="status" className="text-piedra mb-6">Cargando tu progreso…</p>}
        {progreso === "error" && (
          <p role="alert" className="bg-piedra border-[2.5px] border-caoba text-caoba font-bold rounded-xl p-4 mb-6">
            No se pudo cargar tu progreso. Revisa tu conexión a internet y vuelve a abrir esta página.
          </p>
        )}

        <dl className="grid grid-cols-3 gap-4 mb-10">
          {cifras.map(([valor, etiqueta]) => (
            <div key={etiqueta} className="bg-piedra border-[2.5px] border-hilo rounded-xl p-4 md:p-5 text-center flex flex-col-reverse">
              <dt className="text-tinta text-sm mt-1">{etiqueta}</dt>
              <dd className="font-titulo text-2xl md:text-4xl font-extrabold">{progreso ? valor : "…"}</dd>
            </div>
          ))}
        </dl>

        <h2 className="text-2xl font-extrabold mb-4 text-piedra">Mis logros</h2>
        <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 mb-10">
          {logros.map((l) => {
            const ganado = ganados.includes(l);
            return (
              <li
                key={l.id}
                className={`${l.tema} rounded-xl p-4 flex items-center gap-3 border-[2.5px] ${
                  ganado ? "bg-piedra border-hilo" : "bg-selva-oscura/40 border-dashed border-piedra/40 text-piedra"
                }`}
              >
                <span className={`rounded-lg p-1.5 shrink-0 ${ganado ? "bg-(--hilo)" : "bg-piedra/10"}`}>
                  <Motivo nombre={l.motivo} color={ganado ? "var(--sobre-hilo)" : "var(--color-piedra)"} tamano={32} />
                </span>
                <div>
                  <p className="font-bold">{l.nombre}</p>
                  <p className={`text-sm ${ganado ? "text-tinta" : "text-piedra/80"}`}>
                    {ganado ? "¡Lo lograste!" : l.descripcion}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <h2 className="text-2xl font-extrabold mb-4 text-piedra">Mis juegos</h2>
        <ul className="grid md:grid-cols-2 gap-3 mb-10">
          {juegos.map((j) => (
            <li key={j.id} className={j.tema}>
              <Link
                to={j.ruta}
                className="bg-piedra border-[2.5px] border-hilo rounded-xl p-4 flex items-center gap-4 hover:bg-piedra-clara transition"
              >
                <span className="bg-(--hilo) rounded-lg p-1.5 shrink-0"><Motivo nombre={j.motivo} color="var(--sobre-hilo)" tamano={32} /></span>
                <div>
                  <p className="font-bold">{j.nombre}</p>
                  <p className="text-sm text-tinta">{progreso ? resumen(p[j.id]) : "…"}</p>
                </div>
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
