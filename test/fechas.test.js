import assert from "node:assert/strict";
import { test } from "node:test";

import { diasHasta, formatearFecha } from "../src/fechas.js";

test("el año va entero y el día con dos cifras", () => {
  const texto = formatearFecha(new Date(2026, 10, 5));
  assert.match(texto, /^05\/\d\d\/2026$/);
});

test("los días hasta una fecha, y negativos si ya pasó", () => {
  const hoy = new Date(2026, 10, 24);
  assert.equal(diasHasta(new Date(2026, 10, 30), hoy), 6);
  assert.equal(diasHasta(new Date(2026, 10, 20), hoy), -4);
});

test("el mes se muestra de 1 a 12: el 5 de noviembre es 05/11/2026", () => {
  assert.equal(formatearFecha(new Date(2026, 10, 5)), "05/11/2026");
  assert.equal(formatearFecha(new Date(2026, 0, 1)), "01/01/2026");
  assert.equal(formatearFecha(new Date(2026, 11, 31)), "31/12/2026");
});
