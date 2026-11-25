import assert from "node:assert/strict";
import { test } from "node:test";

import { formatearImporte } from "../src/importes.js";

test("los decimales van con coma y siempre dos", () => {
  assert.equal(formatearImporte(5), "5,00 €");
  assert.equal(formatearImporte(12.5), "12,50 €");
});

test("los miles van con punto", () => {
  assert.equal(formatearImporte(1234.5), "1.234,50 €");
  assert.equal(formatearImporte(1234567.891), "1.234.567,89 €");
});

test("los números de cuatro cifras también llevan punto", () => {
  assert.equal(formatearImporte(1000), "1.000,00 €");
  assert.equal(formatearImporte(-1234.5), "-1.234,50 €");
});
