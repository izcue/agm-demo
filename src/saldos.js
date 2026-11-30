// El saldo de una cuenta: la suma de sus movimientos, que viven en Postgres.

import { normaliza } from "./cuentas.js";

export async function saldo(db, cuenta) {
  const { rows } = await db.query("SELECT sum(importe) AS total FROM movimientos WHERE cuenta = $1", [
    normaliza(cuenta),
  ]);
  return parseFloat(rows[0].total);
}
