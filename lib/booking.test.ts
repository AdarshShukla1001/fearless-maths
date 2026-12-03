import { test } from "node:test";
import assert from "node:assert/strict";
import { bookingFields, FIELDS, checkBooking, checkPaper, cleanPhone, grades } from "./booking.ts";

const contact = { parent: " Asha Verma ", phone: "98765 43210", email: "", note: "" };

test("booking offers Class 5 to 10", () => {
  assert.deepEqual(grades, ["5", "6", "7", "8", "9", "10"]);
});
test("phone numbers are tidied, and wrong ones refused", () => {
  assert.equal(cleanPhone("9876543210"), "+91 98765 43210");
  assert.equal(cleanPhone("+91 98765-43210"), "+91 98765 43210");
  assert.equal(cleanPhone("09876543210"), "+91 98765 43210");
  assert.equal(cleanPhone("+44 7700 900123"), "+447700900123");
  assert.equal(cleanPhone("12345"), null);
  assert.equal(cleanPhone("5876543210"), null);
});
test("the form asks for class, name and phone; email is optional but must look real", () => {
  assert.deepEqual(Object.keys(checkBooking({ grade: "", days: [], times: [] }, { parent: "", phone: "", email: "", note: "" })).sort(), ["grade", "parent", "phone"]);
  assert.deepEqual(checkBooking({ grade: "7", days: [], times: [] }, contact), {});
  assert.ok(checkBooking({ grade: "7", days: [], times: [] }, { ...contact, email: "asha@" }).email);
});
test("the email keeps week order and fills blanks", () => {
  const e = bookingFields({ grade: "8", days: ["Sun", "Tue"], times: [] }, contact);
  assert.deepEqual(Object.keys(e), [...FIELDS]);
  assert.equal(e.days, "Tue, Sun");
  assert.equal(e.time, "Any");
  assert.equal(e.phone, "+91 98765 43210");
  assert.equal(e.name, "Asha Verma");
  assert.equal(e.email, "Not given");
  assert.match(e.subject, /Class 8, Asha Verma/);
});
test("the test paper can be a photo or a PDF, up to 7 MB", () => {
  assert.equal(checkPaper(null), undefined);
  assert.equal(checkPaper({ size: 3e6, type: "image/jpeg" }), undefined);
  assert.equal(checkPaper({ size: 3e6, type: "application/pdf" }), undefined);
  assert.match(checkPaper({ size: 3e6, type: "application/zip" }) ?? "", /photo or a PDF/);
  assert.match(checkPaper({ size: 8 * 1024 * 1024, type: "image/png" }) ?? "", /too big/);
});
test("the email says whether a paper is attached", () => {
  const b = { grade: "9", days: [], times: [] };
  assert.equal(bookingFields(b, contact)["test-paper"], "Not sent");
  const e = bookingFields(b, contact, true);
  assert.equal(e["test-paper"], "Attached");
  assert.match(e.subject, /\+ test paper/);
});
