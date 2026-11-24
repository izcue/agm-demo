import assert from "node:assert/strict";
import { test } from "node:test";

import { formatearImporte } from "../src/importes.js";

test("los decimales van con coma y siempre dos", () => {
  assert.equal(formatearImporte(5), "5,00 €");
  assert.equal(formatearImporte(12.5), "12,50 €");
});
