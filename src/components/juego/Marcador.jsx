// Barra fija con los puntos, el avance y un contador ("3/12").
// `avance` va de 0 a 1; si no se pasa, no se dibuja la barra.
// `etiqueta` reemplaza a los puntos cuando el juego cuenta otra cosa (por ejemplo, intentos).
export default function Marcador({ tema, puntos, etiqueta, avance, contador }) {
  const izquierda = etiqueta ?? (puntos != null ? `⭐ ${puntos} pts` : null);
  return (
    <div className={`sticky top-0 z-40 w-full px-6 py-3 shadow-lg ${tema.barra}`}>
      <div className="max-w-3xl mx-auto flex gap-4 justify-between items-center text-white font-bold">
        {izquierda && <div className="bg-white/20 rounded-2xl px-4 py-2">{izquierda}</div>}
        {avance != null && (
          <div
            className="flex-1 bg-white/20 rounded-full h-3"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(avance * 100)}
          >
            <div
              className="bg-[#E9C46A] h-3 rounded-full transition-all duration-500"
              style={{ width: `${avance * 100}%` }}
            />
          </div>
        )}
        {contador && <div className="bg-white/20 rounded-2xl px-4 py-2 ml-auto">{contador}</div>}
      </div>
    </div>
  );
}
