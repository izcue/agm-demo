import assert from "node:assert/strict";
import { test } from "node:test";

import { normaliza } from "../src/cuentas.js";

test("sin espacios", () => {
  assert.equal(normaliza("ES12 3456"), "ES123456");
});

test("pasa a mayúsculas", () => {
  assert.equal(normaliza("es12 3456"), "ES123456");
});
