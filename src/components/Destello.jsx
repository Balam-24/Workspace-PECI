// Destello de cuatro puntas, como los del jaguar de la portada.
export default function Destello({ tamano = 16, className = "" }) {
  return (
    <svg viewBox="0 0 20 20" width={tamano} height={tamano} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M10 0C11 6 14 9 20 10C14 11 11 14 10 20C9 14 6 11 0 10C6 9 9 6 10 0Z" fill="#f8d675" />
    </svg>
  );
}
