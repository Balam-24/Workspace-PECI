// Estilos por sección. Todas comparten las mismas clases: lo que cambia son las variables
// --hilo, --sobre-hilo y --fondo, definidas en index.css (.tema-cenote, .tema-milpa, ...).
// El texto nunca va en el color del hilo: los hilos son claros y no se leerían sobre blanco.
const tema = (nombre) => {
  const hilo = `tema-${nombre}`;
  return {
    hilo,
    pagina: `${hilo} bg-(--fondo) text-hilo`,
    hero: `${hilo} bg-(--hilo) text-(--sobre-hilo)`,
    barra: `${hilo} bg-hilo`,
    claro: "text-(--sobre-hilo)/80",
    suave: "text-(--sobre-hilo)",
    titulo: "text-hilo",
    caja: "bg-white border-hilo",
    puntos: "text-hilo",
    relleno: "bg-(--hilo)",
    boton: "bg-ocre text-hilo border-2 border-hilo",
    secundario: "bg-white border-2 border-hilo text-hilo",
  };
};

export const temas = Object.fromEntries(
  ["ambiente", "cenote", "selva", "milpa", "plantas", "lengua"].map((n) => [n, tema(n)])
);
