// Importes en euros, en el formato de España.

// Se usa la configuración regional "de-DE" y no "es-ES" a propósito: es-ES no pone
// el punto en los números de cuatro cifras (1234,50), y aquí siempre debe ir.
const formato = new Intl.NumberFormat("de-DE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 1.234,50 €: los miles con punto y los decimales con coma, siempre dos. */
export function formatearImporte(euros) {
  return `${formato.format(euros)} €`;
}
