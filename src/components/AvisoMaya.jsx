import { useState } from "react";

const CLAVE = "aviso-maya-cerrado";

// Aviso fijo mientras ninguna persona hablante de maya haya revisado los textos.
// Se puede cerrar, pero vuelve a aparecer en cada visita nueva.
export default function AvisoMaya() {
  const [cerrado, setCerrado] = useState(() => sessionStorage.getItem(CLAVE) === "1");

  if (cerrado) return null;

  const cerrar = () => {
    sessionStorage.setItem(CLAVE, "1");
    setCerrado(true);
  };

  return (
    <div role="note" className="bg-ocre-claro text-hilo border-b-2 border-dashed border-ocre text-sm">
      <div className="max-w-5xl mx-auto px-4 py-2 flex items-center gap-3">
        <p className="flex-1">
          <strong>Aviso:</strong> los textos en maya todavía no los revisa una persona hablante de maya. Pueden tener errores.
        </p>
        <button
          onClick={cerrar}
          className="shrink-0 font-bold underline underline-offset-2 px-2 py-1 rounded"
        >
          Entendido
        </button>
      </div>
    </div>
  );
}
