import { test } from "node:test";
import assert from "node:assert/strict";
import { grades } from "./booking.ts";
import { marksLost, paperGrades, papers } from "./papers.ts";

test("there is one paper for every class we teach", () => assert.deepEqual(paperGrades, grades));
test("each gap comes from an earlier class and no line repeats", () => {
  for (const g of paperGrades) {
    assert.equal(papers[g].length, 3);
    for (const m of papers[g]) { assert.ok(m.from < Number(g), `${g}: ${m.gap}`); assert.notEqual(m.wrote, m.right); assert.ok(m.marks >= 1 && m.marks <= 5); }
    assert.equal(new Set(papers[g].map((m) => m.gap)).size, 3);
    assert.equal(marksLost(g), papers[g].reduce((n, m) => n + m.marks, 0));
  }
});
test("the sums really are wrong as written and right as corrected", () => {
  const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ${b}`);
  near(0.5 + 0.25, 0.75); near(6 * 4, 24); assert.ok(3 / 4 > 3 / 8);
  near(7 - 2 * 3, 1); near(0.25 * 40, 10); near((20 / 5) * 2, 8); near((20 / 5) * 3, 12);
  near(1 / 2 + 1 / 3, 5 / 6); near(-4 - 3, -7); near(2 * 4 + 6, 14);
  near(-3 * -4, 12); near((100 - 80) / 80, 0.25); near(2 ** 3 * 2 ** 2, 2 ** 5);
  near(Math.sqrt(9 + 16), 5); for (const x of [1, 5]) near(3 * (x - 2), 3 * x - 6); near(2 * -3 + 1, -5);
  for (const x of [1, 5]) near((x + 3) ** 2, x * x + 6 * x + 9); near((8 - 2) / (3 - 1), 3); for (const x of [2, 3]) near(x * x - 5 * x + 6, 0);
});
test("words stay kind and never promise marks", () => {
  for (const g of paperGrades) for (const m of papers[g]) assert.doesNotMatch(`${m.happened} ${m.step} ${m.gap}`, /weak|stupid|careless|silly|guarantee|will improve/i);
});
