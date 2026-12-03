export const grades = ["5", "6", "7", "8", "9", "10"];
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const times = ["Morning", "Afternoon", "Evening"];

export type Booking = { grade: string; days: string[]; times: string[] };
/** How we reach the parent. It never asks for the child's name. */
export type Contact = { parent: string; phone: string; email: string; note: string };
export type Problems = Partial<Record<"parent" | "phone" | "email" | "grade" | "paper", string>>;

/** FormSubmit's limit for all attachments together. */
export const PAPER_MAX_MB = 10;

/** A photo or PDF of the last test paper is optional; when given it must be one we can open, and small enough to email. */
export function checkPaper(file: { size: number; type: string } | null): string | undefined {
  if (!file) return undefined;
  if (!/^image\//.test(file.type) && file.type !== "application/pdf") return "Please choose a photo or a PDF.";
  if (file.size > PAPER_MAX_MB * 1024 * 1024) return `This file is too big. Please choose one under ${PAPER_MAX_MB} MB.`;
  return undefined;
}

const inOrder = (all: string[], picked: string[]) => all.filter((x) => picked.includes(x)).join(", ") || "Any";

/** An Indian mobile as "+91 98765 43210", or any number written with a country code as "+<digits>". Null if it cannot be dialled. */
export function cleanPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let d = digits;
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (/^[6-9]\d{9}$/.test(d)) return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
  if (raw.trim().startsWith("+") && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

export function checkBooking(b: Booking, c: Contact): Problems {
  const p: Problems = {};
  if (!b.grade) p.grade = "Please choose your child’s class.";
  if (c.parent.trim().length < 2) p.parent = "Please write your name.";
  if (!cleanPhone(c.phone)) p.phone = "Please write a 10-digit mobile number.";
  if (c.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) p.email = "This email address looks incomplete.";
  return p;
}

/** The fields of the email we receive, in reading order. Keys starting with "_" are FormSubmit settings, not shown as rows. */
export function bookingEmail(b: Booking, c: Contact, cc = "", paper = false): Record<string, string> {
  const email = c.email.trim();
  return {
    _subject: `Free class booking${paper ? " + test paper" : ""}: Class ${b.grade}, ${c.parent.trim()}`,
    _template: "table",
    _captcha: "false",
    ...(cc ? { _cc: cc } : {}),
    ...(email ? { _replyto: email } : {}),
    "Parent’s name": c.parent.trim(),
    "Phone": cleanPhone(c.phone) ?? c.phone.trim(),
    "Email": email || "Not given",
    "Class": b.grade,
    "Days that suit": inOrder(days, b.days),
    "Time of day": inOrder(times, b.times),
    "Test paper": paper ? "Attached" : "Not sent",
    "Anything else": c.note.trim() || "Nothing",
  };
}
