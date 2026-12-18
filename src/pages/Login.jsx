import { useState } from "react";
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";
import Friso from "../components/puuc/Friso";
import Columnillas from "../components/puuc/Columnillas";

const ERRORES = {
  "auth/invalid-credential": "El correo o la contraseña no coinciden. Revísalos e inténtalo otra vez.",
  "auth/invalid-email": "Ese correo no es válido. Revisa que esté bien escrito.",
  "auth/missing-password": "Escribe tu contraseña.",
  "auth/email-already-in-use": "Ese correo ya tiene cuenta. Inicia sesión.",
  "auth/weak-password": "La contraseña necesita al menos 6 caracteres.",
  "auth/too-many-requests": "Demasiados intentos. Espera unos minutos y vuelve a intentarlo.",
  "auth/popup-closed-by-user": "Se cerró la ventana de Google antes de terminar.",
  "auth/unauthorized-domain": "Este sitio aún no está autorizado en Firebase para iniciar sesión.",
  "auth/network-request-failed": "No hay conexión. Revisa tu internet.",
};

const mensajeDeError = (codigo) =>
  ERRORES[codigo] ?? "No se pudo iniciar sesión. Inténtalo otra vez.";

export default function Login() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [esRegistro, setEsRegistro] = useState(false);
  const [error, setError] = useState("");

  const loginConGoogle = async () => {
    setError("");
    try {
      await signInWithPopup(auth, provider);
      navigate("/");
    } catch (err) {
      setError(mensajeDeError(err.code));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (esRegistro) {
        const resultado = await createUserWithEmailAndPassword(auth, correo, contrasena);
        await updateProfile(resultado.user, { displayName: nombre });
      } else {
        await signInWithEmailAndPassword(auth, correo, contrasena);
      }
      navigate("/");
    } catch (err) {
      setError(mensajeDeError(err.code));
    }
  };

  const campo =
    "w-full bg-piedra-clara border-2 border-selva-oscura rounded-xl px-4 py-3 placeholder:text-selva/70 focus:outline-none focus:ring-4 focus:ring-ocre/60";
  const botonSecundario =
    "w-full bg-piedra-clara border-[2.5px] border-selva-oscura rounded-xl px-6 py-3 font-bold";

  return (
    <main className="min-h-screen bg-selva text-selva-oscura flex flex-col">
      <Friso alto={120} />

      <div className="flex-1 w-full max-w-5xl mx-auto px-6 py-10 grid gap-10 md:grid-cols-[1fr_360px] items-center">
        <div className="text-piedra">
          <img src="/logo.png" alt="" className="h-24 md:h-28 mb-4" />
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-none">MayaPlay</h1>
          <p lang="yua" className="italic font-bold text-ocre text-lg md:text-xl mt-2">Ko'ox kanik yéetel báaxal</p>
          <p className="text-lg mt-4 max-w-md leading-relaxed">
            Juegos para aprender la lengua, la milpa y la selva mayas. Hecho en Oxkutzcab.
          </p>
        </div>

        <div className="bg-piedra border-[3px] border-selva-oscura rounded-2xl p-6 md:p-7 shadow-[0_6px_0_#16302a]">
          <h2 className="text-3xl font-extrabold">{esRegistro ? "Crear cuenta" : "¡Bienvenido!"}</h2>
          <p lang="yua" className="italic font-bold text-caoba mb-5">
            {esRegistro ? "Ts'o'ok u páajtal — Comenzar" : "Ka'aten"}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="space-y-3 mb-4">
              {esRegistro && (
                <input
                  type="text"
                  placeholder="Tu nombre"
                  aria-label="Tu nombre"
                  autoComplete="given-name"
                  value={nombre}
                  onChange={e => setNombre(e.target.value)}
                  className={campo}
                />
              )}
              <input
                type="email"
                placeholder="Correo electrónico"
                aria-label="Correo electrónico"
                autoComplete="email"
                value={correo}
                onChange={e => setCorreo(e.target.value)}
                className={campo}
              />
              <input
                type="password"
                placeholder="Contraseña"
                aria-label="Contraseña"
                autoComplete={esRegistro ? "new-password" : "current-password"}
                value={contrasena}
                onChange={e => setContrasena(e.target.value)}
                className={campo}
              />
            </div>

            {error && <p role="alert" className="text-caoba font-bold text-sm mb-4">{error}</p>}

            <button
              type="submit"
              className="w-full bg-ocre border-[2.5px] border-selva-oscura rounded-xl py-3 font-bold shadow-[0_4px_0_var(--color-selva-oscura)] active:translate-y-1 active:shadow-none transition-[transform,box-shadow] duration-75"
            >
              {esRegistro ? "Crear mi cuenta" : "Entrar a jugar"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-4 text-sm" aria-hidden="true">
            <span className="flex-1 border-t-2 border-dashed border-selva-oscura" />o
            <span className="flex-1 border-t-2 border-dashed border-selva-oscura" />
          </div>

          <button onClick={loginConGoogle} className={`${botonSecundario} flex items-center justify-center gap-3`}>
            <img src="https://www.google.com/favicon.ico" alt="" className="w-5 h-5" />
            Continuar con Google
          </button>

          <button
            onClick={() => setEsRegistro(!esRegistro)}
            className="block mx-auto mt-4 text-sm font-bold underline underline-offset-4"
          >
            {esRegistro ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
          </button>
        </div>
      </div>

      <Columnillas alto={38} />
    </main>
  );
}
