import assert from "node:assert/strict";
import { test } from "node:test";

import { formatearPorcentaje } from "../src/porcentajes.js";

test("el signo va detrás, separado por un espacio", () => {
  assert.match(formatearPorcentaje(0.5), / %$/);
});
