import { test } from "node:test";
import assert from "node:assert/strict";
import { bookingMessage } from "./booking.ts";

test("message keeps week order and fills blanks", () => {
  const m = bookingMessage({ grade: "5", days: ["Sun", "Tue"], times: [] });
  assert.match(m, /Class: 5/);
  assert.match(m, /Tue, Sun/);
  assert.match(m, /Time: Any/);
});
