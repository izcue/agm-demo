// El saldo de una cuenta: la suma de sus movimientos, que viven en Postgres.

export async function saldo(db, cuenta) {
  const { rows } = await db.query("SELECT sum(importe) AS total FROM movimientos WHERE cuenta = $1", [
    cuenta,
  ]);
  return parseFloat(rows[0].total);
}
