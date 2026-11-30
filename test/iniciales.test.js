import assert from "node:assert/strict";
import { test } from "node:test";

import { iniciales } from "../src/iniciales.js";

test("la primera letra de cada palabra, en mayúscula", () => {
  assert.equal(iniciales("ana maría lópez"), "AML");
});

test("dos espacios seguidos, o espacios en los extremos, no rompen las iniciales", () => {
  assert.equal(iniciales("ana  maría   lópez"), "AML");
  assert.equal(iniciales("  ana maría "), "AM");
});
