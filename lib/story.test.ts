import { test } from "node:test";
import assert from "node:assert/strict";
import { blocks, blocksFor, buildMessage, buildResult, emptyStory, oldestWeak, readEvening, readGoal, readHomeTest, readTone, shaken, type Story } from "./story.ts";

const story = (s: Partial<Story>): Story => ({ ...emptyStory, grade: 8, ...s });

test("blocks are limited to the child's class", () => {
  assert.deepEqual(blocksFor(3).map((b) => b.id), ["place", "tables", "words"]);
  assert.ok(blocksFor(8).some((b) => b.id === "algebra"));
});
test("no block has a root later than its class, and every support sits lower", () => {
  for (const b of blocks) {
    assert.ok(b.rootClass <= b.from, b.id);
    for (const r of b.restsOn) { const under = blocks.find((x) => x.id === r)!; assert.ok(under, r); assert.ok(under.from <= b.from, `${b.id} on ${r}`); assert.ok(under.row <= b.row, `${b.id} on ${r}`); }
  }
});
test("a weak block shakes everything resting on it, not its neighbours", () => {
  assert.deepEqual([...shaken({ tables: "missing" }, 8)].sort(), ["algebra", "decimals", "division", "fractions", "words"]);
  assert.deepEqual([...shaken({ place: "wobbly" }, 8)], ["decimals"]);
  assert.equal(shaken({}, 8).size, 0);
  assert.equal(shaken(null, 8).size, 0);
});
test("the oldest root is chosen, and missing beats wobbly of the same age", () => {
  assert.equal(oldestWeak({ algebra: "missing", division: "wobbly" }, 8)?.id, "division");
  assert.equal(oldestWeak({ place: "wobbly", tables: "missing" }, 8)?.id, "tables");
  assert.equal(oldestWeak({ words: "wobbly", division: "missing" }, 6)?.id, "division");
  assert.equal(oldestWeak({ tables: "wobbly", division: "missing" }, 6)?.id, "tables");
  assert.equal(oldestWeak({}, 8), null);
});
test("weak blocks from a higher class are ignored after changing class", () => {
  assert.equal(oldestWeak({ algebra: "missing" }, 4), null);
});
test("a same-class root is not described as older", () => {
  assert.doesNotMatch(buildResult(story({ grade: 4, tower: { fractions: "wobbly" } })).because, /never settled/);
  assert.match(buildResult(story({ tower: { fractions: "wobbly" } })).because, /Class 4/);
});
test("the evening line finds the biggest drop", () => {
  assert.equal(readEvening([20, 60, 60, 60]), "start");
  assert.equal(readEvening([80, 30, 30, 30]), "first");
  assert.equal(readEvening([80, 75, 20, 30]), "stuck");
  assert.equal(readEvening([80, 75, 70, 20]), "test");
  assert.equal(readEvening([60, 55, 60, 65]), "steady");
});
test("home and test", () => {
  assert.equal(readHomeTest({ home: 8, test: 4 }), "hidden");
  assert.equal(readHomeTest({ home: 4, test: 3 }), "both");
  assert.equal(readHomeTest({ home: 8, test: 7 }), "close");
});
test("tones are read from plain English, Hinglish and Hindi", () => {
  assert.equal(readTone("I’m so stupid"), "shame");
  assert.equal(readTone("mujhe nahi aata"), "shame");
  assert.equal(readTone("I go blank"), "fear");
  assert.equal(readTone("डर लगता है"), "fear");
  assert.equal(readTone("so boring"), "bored");
  assert.equal(readTone("I hate it"), "avoid");
  assert.equal(readTone("xyz"), "heard");
  assert.equal(readTone("  "), "none");
});
test("words about self-harm always win over other tones", () => {
  for (const s of ["I'm stupid and I want to die", "I hate it, I’ll kill myself", "i wish I were dead", "mar jaunga", "मैं मर जाऊंगा", "मुझे जीना नहीं है"]) assert.equal(readTone(s), "crisis", s);
  assert.notEqual(readTone("this homework is killing me"), "crisis");
});
test("the goal never promises and flags short time and big climbs", () => {
  assert.match(readGoal({ last: 50, hope: 60, weeks: 1 }), /1 week to go/);
  assert.match(readGoal({ last: 40, hope: 80, weeks: 10 }), /more than one test/);
  assert.match(readGoal({ last: 60, hope: 60, weeks: 5 }), /Holding steady/);
  for (const weeks of [1, 4, 10]) assert.doesNotMatch(readGoal({ last: 40, hope: 60, weeks }), /will (get|reach|score)|guarantee|promise/i);
});
test("skipping everything still gives a kind result", () => {
  const r = buildResult(emptyStory);
  assert.match(r.lookFirst, /place value/);
  assert.equal(r.wins.length, 3);
  assert.match(r.noticed[0], /not sure yet/);
});
test("firm tower with a test drop points to pressure", () => {
  assert.match(buildResult(story({ tower: {}, homeTest: { home: 9, test: 4 } })).lookFirst, /in a test/);
});
test("the message lists answers in words and never the child's words", () => {
  const s = story({ grade: 5, evening: [80, 75, 20, 30], homeTest: { home: 8, test: 4 }, tower: { tables: "missing", decimals: "wobbly" }, said: "I am stupid, says Riya", goal: { last: 48, hope: 65, weeks: 6 } });
  const m = buildMessage(s, buildResult(s));
  for (const x of ["Class: 5", "gets stuck", "8 at home, 4 in a test", "Missing: Times tables", "Wobbly: Decimals", "48%", "65%", "6 weeks", "equal groups"]) assert.ok(m.includes(x), x);
  assert.doesNotMatch(m, /stupid|Riya/);
  assert.doesNotMatch(m, /\n\n\n/);
});
