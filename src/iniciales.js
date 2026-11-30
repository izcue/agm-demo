// Iniciales de un nombre, para el avatar de cada persona.

/** "Ana María López" → "AML": la primera letra de cada palabra, en mayúscula. */
export function iniciales(nombre) {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}
