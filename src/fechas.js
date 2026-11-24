// Fechas para enseñar en pantalla, en el formato de España.

/** dd/mm/aaaa, con ceros a la izquierda. */
export function formatearFecha(fecha) {
  const dia = String(fecha.getDate()).padStart(2, "0");
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  return `${dia}/${mes}/${fecha.getFullYear()}`;
}

/** Los días que faltan hasta `hasta`, contando desde `desde`; negativo si ya pasó. */
export function diasHasta(hasta, desde = new Date()) {
  const unDia = 24 * 60 * 60 * 1000;
  return Math.round((hasta - desde) / unDia);
}
