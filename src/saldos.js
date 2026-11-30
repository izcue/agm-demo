// El saldo de una cuenta: la suma de sus movimientos, que viven en Postgres.

import { normaliza } from "./cuentas.js";

export async function saldo(db, cuenta) {
  const { rows } = await db.query("SELECT sum(importe) AS total FROM movimientos WHERE cuenta = $1", [
    normaliza(cuenta),
  ]);
  // Sin movimientos, sum() devuelve NULL: el saldo es 0, no NaN.
  const total = rows[0].total;
  return total === null ? 0 : parseFloat(total);
}
