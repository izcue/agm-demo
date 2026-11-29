import assert from "node:assert/strict";
import { test } from "node:test";

import { formatearPorcentaje } from "../src/porcentajes.js";

test("el signo va detrás, separado por un espacio", () => {
  assert.match(formatearPorcentaje(0.5), / %$/);
});

test("el decimal va con coma y siempre una cifra", () => {
  assert.equal(formatearPorcentaje(0.123), "12,3 %");
  assert.equal(formatearPorcentaje(0.5), "50,0 %");
});

test("los miles van con punto", () => {
  assert.equal(formatearPorcentaje(12.345), "1.234,5 %");
});

test("un porcentaje desconocido sale como guion, no como NaN", () => {
  assert.equal(formatearPorcentaje(undefined), "—");
  assert.equal(formatearPorcentaje(null), "—");
  assert.equal(formatearPorcentaje(NaN), "—");
  assert.equal(formatearPorcentaje("abc"), "—");
});

test("el cero sigue siendo un porcentaje válido", () => {
  assert.equal(formatearPorcentaje(0), "0,0 %");
});
