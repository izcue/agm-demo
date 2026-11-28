// Porcentajes, en el formato de España.

// Se usa "de-DE" y no "es-ES" a propósito: es-ES no pone el punto de los miles
// en los números de cuatro cifras.
const formato = new Intl.NumberFormat("de-DE", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** 12,3 %: con una cifra decimal, coma decimal y un espacio antes del signo. */
export function formatearPorcentaje(fraccion) {
  return `${formato.format(fraccion * 100)} %`;
}
