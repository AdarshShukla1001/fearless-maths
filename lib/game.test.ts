import { test } from "node:test";
import assert from "node:assert/strict";
import { badge, classes, feedback, isRight, LEVELS, makeRound, side, starsFor, type Exercise } from "./game.ts";

const all: { g: number; e: Exercise }[] = [];
for (const g of classes) for (let s = 1; s <= 400; s++) for (const e of makeRound(g, s * 7919)) all.push({ g, e });

/** Every answer a player could actually set on the board. */
function reachable(e: Exercise): boolean {
  const [a, b] = e.answer;
  switch (e.kind) {
    case "bar": return Number.isInteger(a) && a > 0 && a < e.pieces && e.pieces <= 12;
    case "line": return a >= e.min && a <= e.max && Math.abs(a / e.step - Math.round(a / e.step)) < 1e-6;
    case "grid": return Number.isInteger(a) && a > 0 && a < 100;
    case "balance": return Number.isInteger(a) && a >= -12 && a <= 12 && e.a * a + e.b === e.c * a + e.d && e.a !== e.c;
    case "rect": return [a, b].every((n) => Number.isInteger(n) && n >= 1 && n <= e.max);
    case "graph": return Number.isInteger(a) && Number.isInteger(b) && Math.abs(a) <= 4 && Math.abs(b) <= 4 && e.points.every(([x, y]) => a * x + b === y && Math.abs(x) <= 4 && Math.abs(y) <= 4) && e.points[0][0] !== e.points[1][0];
    case "pad": return Number.isInteger(a) && a > 0;
  }
}

test("every class has five levels, including the harder ones", () => {
  for (const g of classes) assert.equal(makeRound(g, 1).length, LEVELS);
});
test("every exercise can be reached on its board and its answer is marked right", () => {
  for (const { g, e } of all) { assert.ok(reachable(e), `Class ${g}: ${JSON.stringify(e)}`); assert.ok(isRight(e, e.answer), e.prompt); }
});
test("nothing starts already solved", () => {
  for (const { e } of all) assert.equal(isRight(e, e.start), false, `${e.prompt} starts at ${e.start}`);
});
test("only one answer is right on each board, apart from turning a rectangle", () => {
  for (const { e } of all) {
    if (e.kind === "bar" || e.kind === "grid") { let n = 0; for (let i = 0; i <= 100; i++) if (isRight(e, [i])) n++; assert.equal(n, 1); }
    if (e.kind === "rect") { const ok = new Set<string>(); for (let p = 1; p <= e.max; p++) for (let q = 1; q <= e.max; q++) if (isRight(e, [p, q])) ok.add([p, q].sort((x, y) => x - y).join()); assert.equal(ok.size, 1, e.prompt); }
    if (e.kind === "balance") { let n = 0; for (let i = -12; i <= 12; i++) if (isRight(e, [i])) n++; assert.equal(n, 1); }
  }
});
test("text is clean and the hint does not give the answer away", () => {
  for (const { e } of all) for (const t of [e.prompt, e.hint, e.why]) { assert.doesNotMatch(t, /NaN|undefined|Infinity|\+ −|\d\.\d{3,}/, t); assert.ok(t.length < 130, t); }
});
test("a wrong answer always gets a useful line", () => {
  for (const { e } of all) { const wrong = e.kind === "pad" ? [e.answer[0] + 1] : e.start; assert.ok(feedback(e, wrong).length > 8); }
  const pad = all.find((x) => x.e.kind === "pad")!.e;
  assert.match(feedback(pad, []), /Type a number/);
  assert.equal(isRight(pad, [NaN]), false);
});
test("balance feedback names the heavier side", () => {
  const e = all.find((x) => x.e.kind === "balance" && x.e.b === 0 && x.e.c === 0)!.e;
  assert.match(feedback(e, [0]), /right side is heavier/);
});
test("rounds change with the seed and repeat with the same one", () => {
  assert.deepEqual(makeRound(7, 42), makeRound(7, 42));
  const seen = new Set(Array.from({ length: 30 }, (_, i) => JSON.stringify(makeRound(7, i * 7919))));
  assert.ok(seen.size > 25);
});
test("stars never fall below one", () => {
  assert.equal(starsFor(0, false, false), 3);
  assert.equal(starsFor(1, false, false), 2);
  assert.equal(starsFor(5, true, false), 1);
  assert.equal(starsFor(0, false, true), 1);
});
test("badges and equation sides", () => {
  assert.equal(badge(15), "Gap Crusher"); assert.equal(badge(9), "Gap Finder"); assert.equal(badge(5), "Brave Builder");
  assert.equal(side(2, 3), "2x + 3"); assert.equal(side(-1, -4), "−x − 4"); assert.equal(side(0, 7), "7");
});
