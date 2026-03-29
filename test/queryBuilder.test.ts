import assert from "node:assert/strict";

import { buildQuery } from "../src/queryBuilder.js";

assert.equal(
  buildQuery({ q: "typescript", page: 2, published: true }),
  "page=2&published=true&q=typescript"
);

console.log("OK");
