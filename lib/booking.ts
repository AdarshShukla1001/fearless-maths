export const grades = ["5", "6", "7", "8", "9", "10"];
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const times = ["Morning", "Afternoon", "Evening"];

export type Booking = { grade: string; days: string[]; times: string[] };

/** What the parent sends on WhatsApp. It never includes a child's name. */
export function bookingMessage(b: Booking): string {
  const inOrder = (all: string[], picked: string[]) => all.filter((x) => picked.includes(x)).join(", ") || "Any";
  return [
    "Hello, I would like to book a free first maths class for my child.",
    "",
    `Class: ${b.grade || "Not chosen"}`,
    `Days that suit: ${inOrder(days, b.days)}`,
    `Time: ${inOrder(times, b.times)}`,
  ].join("\n");
}

/** Sent with a photo the parent attaches. It asks for nothing that names the child. */
export function paperMessage(grade?: string): string {
  return [
    "Hello, I would like a free check of my child’s last maths test paper.",
    "",
    ...(grade ? [`Class: ${grade}`] : []),
    "I will attach a photo with the name and school covered.",
  ].join("\n");
}
