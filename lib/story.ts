/** Rules behind the maths story. Pure functions: nothing here stores or sends anything. */

export type Firmness = "firm" | "wobbly" | "missing";
export type Story = {
  grade: number | null;
  /** Calm at four moments, 0 to 100. Null means "not sure". */
  evening: number[] | null;
  /** Sums right out of ten. */
  homeTest: { home: number; test: number } | null;
  tower: Record<string, Firmness> | null;
  /** The child's words. Read on the device only and never put in a message. */
  said: string;
  goal: { last: number; hope: number; weeks: number } | null;
};
export const emptyStory: Story = { grade: null, evening: null, homeTest: null, tower: null, said: "", goal: null };

export const minGrade = 3, maxGrade = 8, maxWeeks = 12;
export const moments = ["Opens the book", "First sum", "Gets stuck", "School test"];

/* ---------- The tower ---------- */
export type Block = { id: string; label: string; row: number; from: number; rootClass: number; restsOn: string[]; root: string; wins: [string, string, string] };

/** `from` is the class where the block first matters; `rootClass` is the older idea beneath it. */
export const blocks: Block[] = [
  { id: "place", label: "Place value", row: 0, from: 3, rootClass: 3, restsOn: [], root: "place value",
    wins: ["Make 34 with ten-rupee and one-rupee coins, then make 43", "Ask which is more, 405 or 450, and how they know", "Read three price tags and put them in order"] },
  { id: "tables", label: "Times tables", row: 0, from: 3, rootClass: 3, restsOn: [], root: "multiplication as equal groups",
    wins: ["Make 3 rows of 4 coins. Ask what 4 rows would be.", "Skip-count in 5s while climbing stairs", "Pick one table and find its pattern together"] },
  { id: "words", label: "Word problems", row: 1, from: 3, rootClass: 3, restsOn: ["tables"], root: "what each operation means",
    wins: ["Act out one problem with objects before writing anything", "Retell the problem without any numbers", "Let your child make up a story for 12 ÷ 3"] },
  { id: "division", label: "Division", row: 1, from: 4, rootClass: 3, restsOn: ["tables"], root: "sharing and grouping",
    wins: ["Share 17 biscuits among 5 people. Talk about the ones left.", "Ask “how many 4s fit in 20?” with real objects", "Turn one times-table fact into a sharing story"] },
  { id: "fractions", label: "Fractions", row: 2, from: 4, rootClass: 4, restsOn: ["division"], root: "parts of a whole",
    wins: ["Fold a paper circle into halves, quarters, eighths", "Ask which is bigger, one third or one quarter, using a roti", "Find three different ways to show one half"] },
  { id: "decimals", label: "Decimals, percent", row: 2, from: 5, rootClass: 4, restsOn: ["place", "fractions"], root: "place value and parts of a whole",
    wins: ["Compare ₹0.35 and ₹0.40 with coins", "Read three price tags and put them in order", "Colour 25 squares of a 10 by 10 grid and name it two ways"] },
  { id: "algebra", label: "Negatives, algebra", row: 3, from: 6, rootClass: 6, restsOn: ["division", "fractions"], root: "negative numbers",
    wins: ["Use a lift: start at floor 2, go down 5. Where are you?", "Think of a number, add 5, get 12. What was it?", "Draw a balance and keep both sides equal"] },
];

export const blocksFor = (grade: number) => blocks.filter((b) => b.from <= grade);
export const nextFirmness: Record<Firmness, Firmness> = { firm: "wobbly", wobbly: "missing", missing: "firm" };
const stateOf = (t: Story["tower"], id: string): Firmness => t?.[id] ?? "firm";

/** Firm blocks that rest, directly or not, on a weak one. */
export function shaken(tower: Story["tower"], grade: number): Set<string> {
  const here = blocksFor(grade), out = new Set<string>();
  const weak = (id: string) => stateOf(tower, id) !== "firm" || out.has(id);
  for (let again = true; again; ) {
    again = false;
    for (const b of here) if (!out.has(b.id) && stateOf(tower, b.id) === "firm" && b.restsOn.some((r) => here.some((h) => h.id === r) && weak(r))) { out.add(b.id); again = true; }
  }
  return out;
}

/** Weak blocks that do not rest on another weak block. Of those: oldest root, then missing before wobbly, then lowest. */
export function oldestWeak(tower: Story["tower"], grade: number): Block | null {
  const here = blocksFor(grade), weak = here.filter((b) => stateOf(tower, b.id) !== "firm");
  const restsOnWeak = (b: Block): boolean => b.restsOn.some((id) => { const under = here.find((h) => h.id === id); return Boolean(under) && (weak.includes(under!) || restsOnWeak(under!)); });
  const rank = (b: Block) => b.rootClass * 100 + (stateOf(tower, b.id) === "missing" ? 0 : 50) + b.row;
  return weak.filter((b) => !restsOnWeak(b)).sort((x, y) => rank(x) - rank(y))[0] ?? null;
}

/* ---------- The evening line ---------- */
export type EveningKind = "start" | "first" | "stuck" | "test" | "steady";
export function readEvening(v: number[]): EveningKind {
  if (v[0] < 35) return "start";
  const drops = [v[0] - v[1], v[1] - v[2], v[2] - v[3]];
  const most = Math.max(...drops);
  return most < 15 ? "steady" : (["first", "stuck", "test"] as const)[drops.indexOf(most)];
}
export const eveningSays: Record<EveningKind, string> = {
  start: "It is hard before maths even begins.",
  first: "It drops on the very first sum.",
  stuck: "It drops when your child gets stuck.",
  test: "It drops in the test.",
  steady: "The evening looks fairly steady.",
};

/* ---------- Home and test ---------- */
export type HomeTestKind = "hidden" | "both" | "close";
export function readHomeTest({ home, test }: { home: number; test: number }): HomeTestKind {
  if (home - test >= 3) return "hidden";
  return home <= 5 && test <= 5 ? "both" : "close";
}
export const homeTestSays: Record<HomeTestKind, string> = {
  hidden: "Your child may know more than the marks show.",
  both: "It is hard in both places, so an older idea may be missing.",
  close: "Home and test look close to each other.",
};

/* ---------- What the child said ---------- */
export type Tone = "crisis" | "shame" | "fear" | "bored" | "avoid" | "calm" | "heard" | "none";
const tones: [Exclude<Tone, "none" | "heard">, RegExp][] = [
  ["crisis", /\b(suicid\w*|kill(ing)? my ?self|want(s|ed)? to die|wanna die|better off dead|wish i (was|were) dead|hurt(ing)? my ?self|harm(ing)? my ?self|self ?harm|end my life|not want to live|don'?t want to live|mar jaa?(un|unga|ungi|na)|marna chaht\w+|jaan de d\w+|jeena nahi)\b|मर जा|मरना चाह|जान दे|जीना नहीं/i],
  ["shame", /\b(stupid|dumb|idiot|useless at|bad at|no good|i can'?t|cannot|never get|not smart|weak|fail(ure)?|bewa?koof|pagal|nahi aata|nahin aata|nahi hota)\b|नहीं आता|बेवकूफ/i],
  ["fear", /\b(scared|afraid|fear|nervous|panic\w*|blank|worried|cry(ing)?|cried|dar|darr?ta|darr?ti|dar lagta)\b|डर/i],
  ["bored", /\b(boring|bored|bore|why do (i|we)|what'?s the point|no use)\b|बोर/i],
  ["avoid", /\b(hate|later|don'?t want|not now|tired|won'?t|leave me|nafrat|baad mein|nahi karna)\b|नफरत|बाद में/i],
  ["calm", /\b(like|love|fun|easy|okay|ok|fine|got it|accha|maza)\b|अच्छा|मज़ा/i],
];
export function readTone(said: string): Tone {
  const text = said.trim().replace(/[’‘]/g, "'");
  if (!text) return "none";
  return tones.find(([, re]) => re.test(text))?.[0] ?? "heard";
}
export const toneReply: Record<Exclude<Tone, "crisis" | "none">, string> = {
  shame: "You’re not bad at maths. There’s a piece we haven’t found yet.",
  fear: "Start with the easiest question on the page. You can come back to the rest.",
  bored: "Show me the part that makes no sense. We’ll find out what it’s for.",
  avoid: "Let’s do just one together, the easiest one. Then a break.",
  calm: "Teach me the bit you like. I want to see how you do it.",
  heard: "Thank you for telling me. Show me the part you do know.",
};

/* ---------- The goal ---------- */
export function readGoal({ last, hope, weeks }: { last: number; hope: number; weeks: number }): string {
  const w = `${weeks} ${weeks === 1 ? "week" : "weeks"}`;
  if (hope <= last) return `Holding steady for the next ${w}. We would keep the base firm and practise each chapter.`;
  const time = weeks <= 2
    ? `With ${w} to go, we would start with the easiest marks and calm test practice. Rebuilding an idea usually takes longer.`
    : weeks <= 6
      ? `With ${w} to go, we would work on one gap and practise this chapter alongside it.`
      : `With ${w} to go, there is room to work on more than one gap before the test.`;
  return hope - last > 25 ? `${time} This is a big climb, so think of it as more than one test.` : time;
}

/* ---------- The result ---------- */
export type Result = { lookFirst: string; because: string; noticed: string[]; wins: string[]; sayTonight: string; classOne: string; block: Block | null };

export function buildResult(st: Story): Result {
  const grade = st.grade ?? maxGrade;
  const block = oldestWeak(st.tower, grade);
  const evening = st.evening && readEvening(st.evening);
  const homeTest = st.homeTest && readHomeTest(st.homeTest);
  const tone = readTone(st.said);

  const noticed: string[] = [];
  if (evening) noticed.push(eveningSays[evening]);
  if (homeTest) noticed.push(homeTestSays[homeTest]);
  if (block) {
    const n = shaken(st.tower, grade).size;
    if (n) noticed.push(`${n} ${n === 1 ? "block rests" : "blocks rest"} on ideas that are not firm yet.`);
  }
  if (!noticed.length) noticed.push("You were not sure yet, and that is fine. Finding out is what the first class is for.");

  const pressure = homeTest === "hidden" || evening === "test";
  const say = tone !== "none" && tone !== "crisis" ? toneReply[tone]
    : pressure ? toneReply.fear
      : evening === "start" ? toneReply.avoid
        : "Show me the part you do know.";
  const classOne = pressure ? "Easy wins first, then the same idea with and without test pressure."
    : evening === "start" ? "A very easy win, so that starting feels safe. Then we look for the gap."
      : "We start with something your child can do, then step back one idea at a time.";

  if (!block) {
    return { noticed, sayTonight: say, classOne, block,
      lookFirst: pressure ? "We would look first at what happens in a test" : "We would look first at place value and what each operation means",
      because: pressure ? "Nothing in the tower looked weak to you, so the marks may be slipping under pressure. We would check both."
        : "When the stuck point is unclear, the safest place to begin is the base of the tower. Firm ideas are quick to check.",
      wins: ["Ask your child to teach you one thing they find easy", "Do one sum with coins instead of on paper", "Stop while it is still going well"] };
  }
  return { noticed, sayTonight: say, classOne, block, wins: block.wins,
    lookFirst: `We would look first at ${block.root}`,
    because: block.rootClass < grade
      ? `The idea under ${block.label.toLowerCase()} usually comes around Class ${block.rootClass}. If it never settled, later chapters wobble.`
      : `This idea sits under ${block.label.toLowerCase()}, and it is being taught around now. This is the easiest time to settle it.` };
}

const toneWord: Partial<Record<Tone, string>> = { shame: "not good enough at maths", fear: "scared of maths", bored: "bored by maths", avoid: "avoiding maths", calm: "fairly calm about maths" };

/** Plain summary a parent can send. It never includes a name or the child's words. */
export function buildMessage(st: Story, r: Result): string {
  const list = (f: Firmness) => blocksFor(st.grade ?? maxGrade).filter((b) => stateOf(st.tower, b.id) === f).map((b) => b.label).join("; ");
  const feeling = toneWord[readTone(st.said)];
  const lines = [
    st.grade ? `Class: ${st.grade}` : "",
    st.evening ? `Evening: ${eveningSays[readEvening(st.evening)]}` : "",
    st.homeTest ? `Right out of 10: ${st.homeTest.home} at home, ${st.homeTest.test} in a test` : "",
    list("missing") ? `Missing: ${list("missing")}` : "",
    list("wobbly") ? `Wobbly: ${list("wobbly")}` : "",
    feeling ? `Feeling: ${feeling}` : "",
    st.goal ? `Last mark ${st.goal.last}%, hoping for ${st.goal.hope}%, next test in ${st.goal.weeks} ${st.goal.weeks === 1 ? "week" : "weeks"}` : "",
  ].filter(Boolean);
  return ["Hello, I drew my child’s maths story.", "", ...lines, "", `First guess: ${r.lookFirst}.`, "I would like to book a free first class."].join("\n");
}
