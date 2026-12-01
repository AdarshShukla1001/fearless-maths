import { test } from "node:test";
import assert from "node:assert/strict";
import { bookingMessage, grades, paperMessage } from "./booking.ts";

test("message keeps week order and fills blanks", () => {
  const m = bookingMessage({ grade: "5", days: ["Sun", "Tue"], times: [] });
  assert.match(m, /Class: 5/);
  assert.match(m, /Tue, Sun/);
  assert.match(m, /Time: Any/);
});
test("booking offers Class 5 to 10", () => {
  assert.deepEqual(grades, ["5", "6", "7", "8", "9", "10"]);
});
test("the paper message asks for the name and school to be covered", () => {
  assert.match(paperMessage("9"), /Class: 9/);
  assert.doesNotMatch(paperMessage(), /Class/);
  assert.match(paperMessage(), /name and school covered/);
});
