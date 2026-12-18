// Barra fija con los puntos, el avance y un contador ("3/12").
// `avance` va de 0 a 1; si no se pasa, no se dibuja la barra.
// `etiqueta` reemplaza a los puntos cuando el juego cuenta otra cosa (por ejemplo, intentos).
// `iconos` (opcional): { izquierda: url, derecha: url } junto a la etiqueta y al contador.
export default function Marcador({ puntos, etiqueta, avance, contador, iconos }) {
  const izquierda = etiqueta ?? (puntos != null ? `${puntos} pts` : null);
  const icono = (src) => src && <img src={src} alt="" className="h-6 w-auto" />;
  return (
    <div className="sticky top-0 z-40 w-full px-6 py-2.5 bg-selva-oscura text-piedra">
      <div className="max-w-3xl mx-auto flex gap-4 justify-between items-center font-bold tabular-nums">
        {izquierda && (
          <div className="flex items-center gap-2">
            {icono(iconos?.izquierda)}
            {izquierda}
          </div>
        )}
        {avance != null && (
          <div
            className="flex-1 h-2.5 rounded-full bg-piedra/20 overflow-hidden"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(avance * 100)}
          >
            <div className="h-full bg-ocre transition-[width] duration-500" style={{ width: `${avance * 100}%` }} />
          </div>
        )}
        {contador && (
          <div className="ml-auto flex items-center gap-2">
            {icono(iconos?.derecha)}
            {contador}
          </div>
        )}
      </div>
    </div>
  );
}
