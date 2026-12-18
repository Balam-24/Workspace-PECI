import { app } from "../firebase";
import { combinarResultado } from "./resultado";

// Progreso de cada niño en Firestore: un documento progreso/{uid} con
// { juegos: { [idJuego]: { veces, mejorPuntos, mejorPorcentaje, ultima } } }.
// Se usa Firestore "lite" (sin caché sin conexión, ~5 veces más ligero) y se importa aquí,
// no en firebase.js, para que solo se descargue al terminar un juego o abrir el progreso.
async function firestore() {
  const fs = await import("firebase/firestore/lite");
  return { ...fs, db: fs.getFirestore(app) };
}

export async function guardarResultado(uid, juego, { puntos = null, porcentaje = null }) {
  const { db, doc, runTransaction, serverTimestamp } = await firestore();
  const ref = doc(db, "progreso", uid);
  await runTransaction(db, async (t) => {
    const previo = (await t.get(ref)).data()?.juegos?.[juego] ?? {};
    t.set(
      ref,
      {
        juegos: {
          [juego]: { ...combinarResultado(previo, { puntos, porcentaje }), ultima: serverTimestamp() },
        },
      },
      { merge: true }
    );
  });
}

export async function leerProgreso(uid) {
  const { db, doc, getDoc } = await firestore();
  const snap = await getDoc(doc(db, "progreso", uid));
  return snap.data()?.juegos ?? {};
}
