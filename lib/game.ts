/** The hero game: five exercises per class, made fresh each time. Pure functions, nothing stored or sent. */

export type Rng = () => number;
type Base = { skill: string; prompt: string; hint: string; why: string; start: number[]; answer: number[] };
export type Exercise = Base & (
  | { kind: "bar"; pieces: number }
  | { kind: "line"; min: number; max: number; step: number; from?: number }
  | { kind: "grid" }
  | { kind: "balance"; a: number; b: number; c: number; d: number }
  | { kind: "rect"; max: number; area: number; perimeter?: number; diff?: number }
  | { kind: "graph"; points: [[number, number], [number, number]] }
  | { kind: "pad"; unit?: string; triangle?: { base?: string; height?: string; slope?: string; angle?: string } }
);

export const classes = [5, 6, 7, 8, 9, 10] as const;
export type Grade = (typeof classes)[number];

export function seeded(seed: number): Rng {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  return () => { s = (s * 48271) % 2147483647; return (s - 1) / 2147483646; };
}
const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T,>(r: Rng, xs: readonly T[]): T => xs[int(r, 0, xs.length - 1)];
const tidy = (n: number) => Math.round(n * 100) / 100;
/** Minus sign that looks like one. */
export const num = (n: number) => (n < 0 ? `−${tidy(-n)}` : `${tidy(n)}`);
const signed = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const term = (a: number) => (a === 1 ? "x" : a === -1 ? "−x" : `${num(a)}x`);
export const side = (a: number, b: number) => (a === 0 ? num(b) : b === 0 ? term(a) : `${term(a)} ${signed(b)}`);

/* ---------- Makers ---------- */
type Maker = (r: Rng) => Exercise;

const equalFraction: Maker = (r) => {
  const [n, d] = pick(r, [[2, 3], [3, 4], [2, 5], [3, 5], [1, 4], [5, 6]]), k = d >= 5 ? 2 : int(r, 2, 3), p = d * k;
  return { kind: "bar", skill: "Equal fractions", pieces: p, start: [0], answer: [n * k], prompt: `Shade ${n}/${d} of the bar.`,
    hint: `Make ${d} equal groups out of ${p} pieces. How many in each group?`, why: `${p} pieces in ${d} groups is ${k} each. ${n} ${n === 1 ? "group" : "groups"} is ${n * k}.` };
};
const addFractions: Maker = (r) => {
  const [a, b] = pick(r, [[2, 3], [2, 4], [3, 4], [3, 6], [2, 6], [4, 6]]), x = 12 / a, y = 12 / b;
  return { kind: "bar", skill: "Adding fractions", pieces: 12, start: [0], answer: [x + y], prompt: `Shade 1/${a} + 1/${b} of the bar.`,
    hint: `Turn each one into twelfths first. 1/${a} of 12 is how many pieces?`, why: `1/${a} is ${x} pieces and 1/${b} is ${y}. Together ${x + y} out of 12.` };
};
const ratioShare: Maker = (r) => {
  const [p, q] = pick(r, [[1, 2], [2, 3], [1, 3], [3, 2], [1, 4]]), k = pick(r, [2, 3].filter((n) => (p + q) * n <= 12)), t = (p + q) * k;
  return { kind: "bar", skill: "Ratio", pieces: t, start: [0], answer: [p * k], prompt: `Shade the red part so that red to white is ${p} : ${q}.`,
    hint: `${p} + ${q} makes ${p + q} equal parts. How many pieces in one part?`, why: `${t} pieces in ${p + q} parts is ${k} each. Red gets ${p} ${p === 1 ? "part" : "parts"}, so ${p * k}.` };
};
const chance: Maker = (r) => {
  const [n, d] = pick(r, [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [5, 6]]), k = d >= 5 ? 2 : int(r, 2, 3), t = d * k;
  return { kind: "bar", skill: "Probability", pieces: t, start: [0], answer: [n * k], prompt: `A bag holds ${t} balls. Colour enough red that the chance of red is ${n}/${d}.`,
    hint: `Chance is red balls out of all ${t}. What is ${n}/${d} of ${t}?`, why: `${n}/${d} of ${t} is ${n * k}, so ${n * k} of the ${t} balls are red.` };
};
const decimalAdd: Maker = (r) => {
  const a = int(r, 8, 26), b = int(r, 5, 48 - a);
  return { kind: "line", skill: "Decimals", min: 0, max: 5, step: 0.1, start: [0], answer: [tidy((a + b) / 10)], prompt: `Move Gappu to ${a / 10} + ${b / 10}.`,
    hint: "Add the tenths first. Ten tenths make one whole.", why: `${a} tenths and ${b} tenths make ${a + b} tenths, which is ${(a + b) / 10}.` };
};
const integerAdd: Maker = (r) => {
  const a = -int(r, 2, 7), b = int(r, 3, 9);
  return { kind: "line", skill: "Negative numbers", min: -10, max: 10, step: 1, from: a, start: [a], answer: [a + b], prompt: `Gappu is at ${num(a)}. Move him to ${num(a)} + ${b}.`,
    hint: "Adding a positive number hops to the right. Count each hop.", why: `From ${num(a)}, ${b} hops to the right lands on ${num(a + b)}.` };
};
const integerSubtract: Maker = (r) => {
  const a = int(r, -3, 4), b = pick(r, [-6, -5, -4, 3, 4, 5, 6]), to = a - b;
  return { kind: "line", skill: "Taking away integers", min: -10, max: 10, step: 1, from: a, start: [a], answer: [to], prompt: `Gappu is at ${num(a)}. Move him to ${num(a)} − ${b < 0 ? `(${num(b)})` : b}.`,
    hint: b < 0 ? "Taking away a negative is the same as adding." : "Taking away hops to the left.", why: b < 0 ? `${num(a)} − (${num(b)}) is ${num(a)} + ${-b}, so ${num(to)}.` : `From ${num(a)}, ${b} hops to the left lands on ${num(to)}.` };
};
const integerTimes: Maker = (r) => {
  const a = int(r, 2, 3), b = int(r, 2, 3), both = r() < 0.4, ans = both ? a * b : -a * b;
  return { kind: "line", skill: "Multiplying integers", min: -10, max: 10, step: 1, start: [0], answer: [ans], prompt: both ? `Move Gappu to (−${a}) × (−${b}).` : `Move Gappu to (−${a}) × ${b}.`,
    hint: both ? "Two negatives multiplied make a positive." : "Think of it as the same backwards jump, again and again.", why: both ? `${a} × ${b} is ${a * b}, and negative times negative is positive.` : `${b} jumps of −${a} land on ${num(ans)}.` };
};
const shadeDecimal: Maker = (r) => {
  const p = int(r, 1, 9) * 10 + 5;
  return { kind: "grid", skill: "Decimals as parts", start: [0], answer: [p], prompt: `The whole grid is 1. Shade 0.${p}.`,
    hint: "One full column is one tenth, 0.1.", why: `0.${p} is ${Math.floor(p / 10)} ${p < 20 ? "tenth" : "tenths"} and 5 hundredths, so ${p} squares.` };
};
const percentOff: Maker = (r) => {
  const [price, off] = pick(r, [[40, 10], [50, 10], [80, 20], [200, 30], [60, 15], [25, 10], [20, 7]]), p = (off / price) * 100;
  return { kind: "grid", skill: "Percent", start: [0], answer: [p], prompt: `A ₹${price} book has ₹${off} off. Shade the percent off.`,
    hint: `Write ${off}/${price} as something out of 100.`, why: `${off}/${price} is the same as ${p}/100, so ${p}% off.` };
};
const profitPercent: Maker = (r) => {
  const [cost, sell] = pick(r, [[80, 100], [50, 60], [200, 230], [40, 58], [60, 81], [120, 150], [25, 30]]), p = ((sell - cost) / cost) * 100;
  return { kind: "grid", skill: "Profit percent", start: [0], answer: [p], prompt: `Bought for ₹${cost}, sold for ₹${sell}. Shade the profit percent.`,
    hint: "Profit percent is always out of the cost price.", why: `Profit is ₹${sell - cost} on ₹${cost}. That is ${p} out of every 100.` };
};
const balance = (skill: string, make: (r: Rng) => { x: number; a: number; b: number; c: number }): Maker => (r) => {
  const { x, a, b, c } = make(r), d = (a - c) * x + b;
  const steps = c ? `Take ${term(c)} from both sides: ${side(a - c, b)} = ${num(d)}.` : b ? `${b > 0 ? `Take ${b} from` : `Add ${-b} to`} both sides: ${term(a)} = ${num(d - b)}.` : `${num(d)} ÷ ${a}.`;
  return { kind: "balance", skill, a, b, c, d, start: [0], answer: [x], prompt: `Find x so that ${side(a, b)} = ${side(c, d)}.`,
    hint: c ? "Do the same thing to both sides. Start with the smaller x." : b ? "Undo the last thing done to x first." : `What times ${a} makes ${num(d)}?`, why: `${steps} So x = ${num(x)}.` };
};
const tablesBalance = balance("Times tables", (r) => ({ x: int(r, 4, 9), a: int(r, 4, 9), b: 0, c: 0 }));
const oneStep = balance("Simple equations", (r) => ({ x: int(r, 3, 12), a: 1, b: pick(r, [-9, -6, -4, 5, 7, 8]), c: 0 }));
const twoStep = balance("Two-step equations", (r) => ({ x: int(r, 2, 9), a: int(r, 2, 5), b: pick(r, [-7, -4, -3, 3, 5, 8]), c: 0 }));
const bothSides = balance("x on both sides", (r) => { const c = int(r, 1, 3); return { x: int(r, 2, 8), a: c + int(r, 1, 3), b: pick(r, [-6, -4, 3, 5]), c }; });
const hardBalance = balance("Linear equations", (r) => { const c = -int(r, 1, 3); return { x: pick(r, [-5, -4, -3, -2, 2, 3, 4, 5, 6]), a: int(r, 1, 4), b: pick(r, [-8, -5, 4, 7]), c }; });
const areaPerimeter: Maker = (r) => {
  const w = int(r, 2, 5), h = w + int(r, 1, 5), area = w * h, perimeter = 2 * (w + h);
  return { kind: "rect", skill: "Area and perimeter", max: 12, area, perimeter, start: [1, 1], answer: [h, w], prompt: `Stretch a rectangle with area ${area} and perimeter ${perimeter}.`,
    hint: `The two sides must add to ${perimeter / 2}, half the perimeter.`, why: `${h} × ${w} is ${area}, and ${h} + ${w} is ${h + w}, half of ${perimeter}.` };
};
const areaDifference: Maker = (r) => {
  const w = int(r, 3, 7), diff = int(r, 2, 5), h = w + diff, area = w * h;
  return { kind: "rect", skill: "Quadratics as area", max: 12, area, diff, start: [1, 1], answer: [h, w], prompt: `x(x + ${diff}) = ${area}. Stretch the rectangle: one side is ${diff} more than the other.`,
    hint: `Find two numbers ${diff} apart that multiply to ${area}.`, why: `${w} × ${h} is ${area}, so x = ${w}.` };
};
const graph = (ms: number[], cs: [number, number]): Maker => (r) => {
  for (;;) {
    const m = pick(r, ms), c = int(r, ...cs), xs = [-4, -3, -2, -1, 0, 1, 2, 3, 4].filter((x) => Math.abs(m * x + c) <= 4);
    if (xs.length < 2 || (m === 0 && c === 0)) continue;
    const i = int(r, 0, xs.length - 2), x1 = xs[i], x2 = xs[int(r, i + 1, xs.length - 1)];
    return { kind: "graph", skill: "Straight-line graphs", points: [[x1, m * x1 + c], [x2, m * x2 + c]], start: [0, 0], answer: [m, c], prompt: "Tilt and slide the line so it hits both stars.",
      hint: "m is how far up the line goes for each step right. c is where it crosses the upright axis.", why: `From star to star it goes ${num(m * (x2 - x1))} up for ${x2 - x1} across, so m = ${num(m)}. It crosses at ${num(c)}, so y = ${side(m, c)}.` };
  }
};
const powers: Maker = (r) => {
  const b = pick(r, [2, 3, 5, 7]), p = int(r, 2, 6), q = int(r, 2, 5);
  return { kind: "pad", skill: "Powers", start: [], answer: [p + q], prompt: `${b}^${p} × ${b}^${q} = ${b}^?  Type the missing power.`,
    hint: `Write out the ${b}s. How many are multiplied altogether?`, why: `${p} of them and ${q} more makes ${p + q}.` };
};
const pythagoras: Maker = (r) => {
  const [p, q, h] = pick(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), leg = r() < 0.4;
  return { kind: "pad", skill: "Pythagoras", unit: "cm", start: [], answer: [leg ? q : h], triangle: leg ? { base: "?", height: `${p} cm`, slope: `${h} cm` } : { base: `${q} cm`, height: `${p} cm`, slope: "?" },
    prompt: "How long is the missing side?", hint: leg ? "Square the longest side, then take away the other square." : "Square the two short sides and add them.", why: leg ? `${h}² − ${p}² is ${q * q}, and that is ${q}².` : `${p}² + ${q}² is ${h * h}, and that is ${h}².` };
};
const trig: Maker = (r) => {
  const L = int(r, 4, 12) * 2, which = r() < 0.5;
  return which
    ? { kind: "pad", skill: "Trigonometry", unit: "m", start: [], answer: [L / 2], triangle: { slope: `${L} m`, height: "?", angle: "30°" }, prompt: `A ${L} m ladder leans at 30° to the ground. How high does it reach?`,
      hint: "sin 30° is height over ladder, and sin 30° = 1/2.", why: `Height is ${L} × 1/2, so ${L / 2} m.` }
    : { kind: "pad", skill: "Trigonometry", unit: "m", start: [], answer: [L], triangle: { base: `${L} m`, height: "?", angle: "45°" }, prompt: `The sun is at 45°. A tree’s shadow is ${L} m. How tall is the tree?`,
      hint: "tan 45° is height over shadow, and tan 45° = 1.", why: `Height is ${L} × 1, so ${L} m.` };
};
const progression: Maker = (r) => {
  const a = int(r, 1, 9), d = int(r, 2, 7), n = int(r, 8, 12);
  return { kind: "pad", skill: "Progressions", start: [], answer: [a + (n - 1) * d], prompt: `${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}… What is the ${n}th number?`,
    hint: `It starts at ${a} and adds ${d} each time. How many adds to reach the ${n}th?`, why: `${n - 1} adds of ${d} is ${(n - 1) * d}. ${a} + ${(n - 1) * d} is ${a + (n - 1) * d}.` };
};

const levels: Record<Grade, Maker[]> = {
  5: [equalFraction, tablesBalance, decimalAdd, shadeDecimal, areaPerimeter],
  6: [ratioShare, integerAdd, oneStep, addFractions, areaPerimeter],
  7: [addFractions, integerSubtract, percentOff, twoStep, areaPerimeter],
  8: [integerTimes, profitPercent, powers, bothSides, graph([1, 2], [-2, 2])],
  9: [chance, hardBalance, pythagoras, graph([-2, -1, 1, 2, 3], [-3, 3]), areaDifference],
  10: [chance, graph([-3, -2, -1, 1, 2, 3], [-3, 3]), trig, progression, areaDifference],
};
export const LEVELS = 5;
export const makeRound = (g: Grade, seed: number): Exercise[] => { const r = seeded(seed); return levels[g].map((m) => m(r)); };

/* ---------- Marking ---------- */
const same = (x: number, y: number) => Math.abs(x - y) < 0.001;
export function isRight(e: Exercise, v: number[]): boolean {
  if (v.length !== e.answer.length || v.some((n) => !Number.isFinite(n))) return false;
  if (e.kind === "rect") { const [p, q] = v; return p * q === e.area && (e.perimeter === undefined || 2 * (p + q) === e.perimeter) && (e.diff === undefined || Math.abs(p - q) === e.diff); }
  return v.every((n, i) => same(n, e.answer[i]));
}
/** Says what their answer gives, so a miss still teaches something. */
export function feedback(e: Exercise, v: number[]): string {
  if (e.kind === "pad") return v.length && Number.isFinite(v[0]) ? (v[0] < e.answer[0] ? "A bit more than that." : "A bit less than that.") : "Type a number first.";
  if (e.kind === "balance") { const l = e.a * v[0] + e.b, r = e.c * v[0] + e.d; return `Left is ${num(l)}, right is ${num(r)}. The ${l > r ? "left" : "right"} side is heavier.`; }
  if (e.kind === "rect") return `That makes area ${v[0] * v[1]}${e.perimeter === undefined ? ` and the sides are ${Math.abs(v[0] - v[1])} apart` : ` and perimeter ${2 * (v[0] + v[1])}`}.`;
  if (e.kind === "graph") { const n = e.points.filter(([x, y]) => v[0] * x + v[1] === y).length; return n ? "One star hit. Now the other." : "No stars yet. Try sliding first."; }
  if (e.kind === "line") return v[0] < e.answer[0] ? "Further to the right." : "Further to the left.";
  return v[0] < e.answer[0] ? "A few more." : "A few too many.";
}
/** Nobody gets zero: working it out with help still earns a star. */
export const starsFor = (misses: number, hinted: boolean, shown: boolean) => (shown ? 1 : Math.max(1, 3 - misses - (hinted ? 1 : 0)));

export function badge(stars: number): string {
  return stars >= 13 ? "Gap Crusher" : stars >= 9 ? "Gap Finder" : "Brave Builder";
}
