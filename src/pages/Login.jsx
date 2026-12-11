import { useState } from "react";
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E3D32] to-[#2C5F4D] flex flex-col items-center justify-center p-6">
      
      {/* Decoraciones */}
      <div className="absolute top-10 left-10 text-[80px] opacity-10">🌿</div>
      <div className="absolute bottom-10 right-10 text-[80px] opacity-10">🐆</div>

      <div className="bg-white rounded-[40px] shadow-2xl p-10 max-w-md w-full text-center">
        
        <img src="/logo.png" alt="MayaPlay" className="h-28 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-[#1E3D32] mb-1">
          {esRegistro ? "Crear cuenta" : "¡Bienvenido!"}
        </h1>
        <p className="italic text-[#A98467] text-sm mb-6">
          {esRegistro ? "Ts'o'ok u páajtal — Comenzar" : "Ka'aten — Bienvenido"}
        </p>

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
        <div className="space-y-4 mb-4">
          {esRegistro && (
            <input
              type="text"
              placeholder="Tu nombre"
              aria-label="Tu nombre"
              autoComplete="given-name"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#2C5F4D] text-gray-700"
            />
          )}
          <input
            type="email"
            placeholder="Correo electrónico"
            aria-label="Correo electrónico"
            autoComplete="email"
            value={correo}
            onChange={e => setCorreo(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#2C5F4D] text-gray-700"
          />
          <input
            type="password"
            placeholder="Contraseña"
            aria-label="Contraseña"
            autoComplete={esRegistro ? "new-password" : "current-password"}
            value={contrasena}
            onChange={e => setContrasena(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#2C5F4D] text-gray-700"
          />
        </div>

        {error && <p role="alert" className="text-red-600 text-sm mb-4">{error}</p>}

        <button
          type="submit"
          className="w-full bg-[#2C5F4D] text-white py-3 rounded-2xl font-bold hover:bg-[#1E3D32] hover:scale-105 transition duration-300 mb-4"
        >
          {esRegistro ? "Registrarse" : "Iniciar sesión"}
        </button>
        </form>

        <p className="text-gray-400 text-sm mb-4">— o —</p>

        <button
          onClick={loginConGoogle}
          className="flex items-center justify-center gap-3 w-full bg-white border-2 border-gray-200 rounded-2xl px-6 py-3 font-bold text-gray-700 hover:bg-gray-50 hover:scale-105 transition duration-300 shadow mb-6"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          Continuar con Google
        </button>

        <button
          onClick={() => setEsRegistro(!esRegistro)}
          className="text-[#2C5F4D] text-sm font-medium hover:underline"
        >
          {esRegistro ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
        </button>
      </div>
    </div>
  );
}