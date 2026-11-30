import assert from "node:assert/strict";
import { after, before, test } from "node:test";

import pg from "pg";

import { saldo } from "../src/saldos.js";

// En la tarea, DATABASE_URL la pone el servicio postgres-18 de AGM. Sin ella, la prueba se salta.
const url = process.env.DATABASE_URL;
const db = url ? new pg.Client({ connectionString: url }) : null;

before(async () => {
  if (!db) return;
  await db.connect();
  await db.query("DROP TABLE IF EXISTS movimientos");
  await db.query("CREATE TABLE movimientos (cuenta text NOT NULL, importe numeric NOT NULL)");
  await db.query("INSERT INTO movimientos VALUES ('ES12', 10.5), ('ES12', -3)");
});

after(async () => {
  if (db) await db.end();
});

test("el saldo es la suma de los movimientos", { skip: !db && "sin DATABASE_URL" }, async () => {
  assert.equal(await saldo(db, "ES12"), 7.5);
});

test("la cuenta se encuentra aunque venga en minúsculas", { skip: !db && "sin DATABASE_URL" }, async () => {
  assert.equal(await saldo(db, "es12"), 7.5);
});
