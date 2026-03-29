import { buildQuery } from "./queryBuilder.js";

console.log(buildQuery({ page: 2, q: "typescript", published: true }));
