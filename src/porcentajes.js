// Porcentajes, en el formato de España.

/** 12,3 %: con una cifra decimal, coma decimal y un espacio antes del signo. */
export function formatearPorcentaje(fraccion) {
  return `${(fraccion * 100).toFixed(1)} %`;
}
