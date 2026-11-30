// Las cuentas se guardan en mayúsculas y sin espacios: «ES12 3456».

export function normaliza(cuenta) {
  return cuenta.replaceAll(" ", "").toUpperCase();
}
