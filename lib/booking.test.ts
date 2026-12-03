import { test } from "node:test";
import assert from "node:assert/strict";
import { bookingEmail, checkBooking, checkPaper, cleanPhone, grades } from "./booking.ts";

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
test("the email keeps week order, fills blanks and copies the second inbox", () => {
  const e = bookingEmail({ grade: "8", days: ["Sun", "Tue"], times: [] }, contact, "copy@example.com");
  assert.equal(e["Days that suit"], "Tue, Sun");
  assert.equal(e["Time of day"], "Any");
  assert.equal(e["Phone"], "+91 98765 43210");
  assert.equal(e["Parent’s name"], "Asha Verma");
  assert.equal(e._cc, "copy@example.com");
  assert.equal(e._replyto, undefined);
  assert.match(e._subject, /Class 8, Asha Verma/);
});
test("the test paper can be a photo or a PDF, up to 10 MB", () => {
  assert.equal(checkPaper(null), undefined);
  assert.equal(checkPaper({ size: 3e6, type: "image/jpeg" }), undefined);
  assert.equal(checkPaper({ size: 3e6, type: "application/pdf" }), undefined);
  assert.match(checkPaper({ size: 3e6, type: "application/zip" }) ?? "", /photo or a PDF/);
  assert.match(checkPaper({ size: 11 * 1024 * 1024, type: "image/png" }) ?? "", /too big/);
});
test("the email says whether a paper is attached", () => {
  const b = { grade: "9", days: [], times: [] };
  assert.equal(bookingEmail(b, contact)["Test paper"], "Not sent");
  const e = bookingEmail(b, contact, "", true);
  assert.equal(e["Test paper"], "Attached");
  assert.match(e._subject, /\+ test paper/);
});
