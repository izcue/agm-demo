// Porcentajes, en el formato de España.

// Se usa "de-DE" y no "es-ES" a propósito: es-ES no pone el punto de los miles
// en los números de cuatro cifras.
const formato = new Intl.NumberFormat("de-DE", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/**
 * 12,3 %: con una cifra decimal, coma decimal y un espacio antes del signo.
 * Si el valor es desconocido (no es un número finito) devuelve «—».
 */
export function formatearPorcentaje(fraccion) {
  if (typeof fraccion !== "number" || !Number.isFinite(fraccion)) return "—";
  return `${formato.format(fraccion * 100)} %`;
}
