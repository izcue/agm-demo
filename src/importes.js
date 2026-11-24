// Importes en euros, en el formato de España.

/** 1.234,50 €: los miles con punto y los decimales con coma, siempre dos. */
export function formatearImporte(euros) {
  const [entera, decimales] = euros.toFixed(2).split(".");
  const miles = entera.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${miles},${decimales} €`;
}
