import assert from "node:assert/strict";
import { test } from "node:test";

import { iniciales } from "../src/iniciales.js";

test("la primera letra de cada palabra, en mayúscula", () => {
  assert.equal(iniciales("ana maría lópez"), "AML");
});
