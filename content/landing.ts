/** All landing page words. Edit here, not in the components. */
import { site } from "@/config/site";
import type { Mood } from "@/components/three/moods";

export const check = { label: "Draw my child’s maths story, free", href: "/gap-check" };
export const cta = { label: "Book a free first class", short: "Free class", href: "/#book" };

export const hero = {
  title: ["Maths marks slipping?", "Let’s find out why."],
  body: "Live one-to-one classes for Class 3 to 8. We find the missing idea, rebuild it with hands-on learning, then practise this week’s school chapter. You see progress every week.",
  strip: site.tutorName
    ? `Taught live by ${site.tutorName}. You can sit in on any class.`
    : "Taught live, one to one. You can sit in on any class.",
  hint: "One missing block makes the rest wobble. Drag it in.",
  done: "Gap filled. Now the rest can stand.",
  fill: "Drop it in for me",
  again: "Play again",
};

export type MoodCard = { id: Mood; name: string; sign: string; parent: string; why: string; tip: string };
export const moods = {
  title: "Which sounds like your child?",
  body: "It usually isn’t laziness, and you are not to blame. Pick the one you know.",
  items: [
    { id: "freezer", name: "Freezing Gappu", sign: "Knows it at home. Goes blank in the test.", parent: "“Marks don’t show what they know.”", why: "Worry takes up the thinking space that maths needs. The answer is still in there, with no room to come out.", tip: "Start with the easiest question on the page. You can come back to the rest." },
    { id: "avoider", name: "Hiding Gappu", sign: "Water, pencil, toilet. Anything but maths.", parent: "“Homework is a fight every evening.”", why: "Not starting feels safer than getting it wrong. It looks like laziness, and it usually is not.", tip: "Let’s do just one together, the easiest one. Then a break." },
    { id: "rusher", name: "Rushing Gappu", sign: "Done in two minutes. Half of it wrong.", parent: "“They lose marks on sums they can do.”", why: "Rushing gets the bad feeling over with. Hearing “be careful” often makes it faster.", tip: "Choose your three best answers and teach them to me." },
    { id: "sad", name: "Gloomy Gappu", sign: "Says “I’m just bad at maths.”", parent: "“They’ve decided they’re not a maths person.”", why: "One unnoticed gap led to many bad days in a row. Now it feels like who they are.", tip: "You’re not bad at maths. There’s a piece we haven’t found yet." },
  ] satisfies MoodCard[],
  source: { label: "Why worry takes up space: Ashcraft and Krause, 2007", href: "https://dx.doi.org/10.3758/BF03194059" },
};

export const help = {
  title: "How marks come back",
  why: {
    title: "Why marks fall",
    body: "Maths is built in order. Pull out one early idea, such as fractions, and the chapters resting on it drop too.",
    pull: "Pull out fractions",
    put: "Put fractions back",
    broken: "Five later chapters went down with it. More tuition on this week’s chapter may not hold.",
    whole: "One piece from Class 5 is carrying chapters all the way to Class 10.",
    source: { label: "Siegler and others, 2012", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3444669" },
    note: "Early fractions and division predict later maths. It is a link, not a guarantee:",
  },
  path: "How we bring them back up",
  steps: [
    { tag: "Find", when: "Class 1", title: "Find the missing idea", body: "Each stumble takes us one idea further back, until we reach the piece that is missing.", sees: "You see: a plain one-page result.", mood: "grumpy" },
    { tag: "Fill", when: "First weeks", title: "Rebuild it by hand", body: "Blocks, rotis and coins before symbols. Nobody says which class the idea is from.", sees: "You see: the first win, in your weekly note.", mood: "curious" },
    { tag: "Play", when: "First weeks", title: "Play it, then write it", body: "A small game makes the idea theirs. Then they do the same idea as a written sum.", sees: "You see: sums done with less help.", mood: "curious" },
    { tag: "Win", when: "Every class", title: "Explain it back", body: "Every class starts with something they can do and ends with them teaching it back.", sees: "You see: your child explaining maths to you.", mood: "happy" },
    { tag: "Catch up", when: "As the gap closes", title: "Use it in school", body: "We practise this week’s chapter and the next test, starting with the easiest question.", sees: "You see: the next school test, marked by their own teacher.", mood: "happy" },
  ] satisfies { tag: string; when: string; title: string; body: string; sees: string; mood: Mood }[],
  targets: "These are our targets. No honest tutor can promise a mark or a date.",
};

export const play = {
  title: "Try a piece of a class",
  body: "Our lessons use toys like these before any written sum. Try one with your child. There is no timer and no score.",
};

export const teacher = {
  title: "I make hard things feel simple.",
  body: [
    "My background is engineering and competitive programming. That work is mostly one habit: when something looks impossible, break it into pieces until one piece is easy.",
    "Here is that habit on a sum many children dread.",
  ],
};

export const progress = {
  title: "What improves, and how you see it",
  body: "You get a short note every week: one win, one gap, what is next, and one sentence to say at home.",
  reportNote: "Sample with an invented child, to show the format.",
  report: {
    who: "Class 6",
    good: "Strong with times tables. Explains thinking clearly when not rushed.",
    gap: "Equal fractions, from Class 5. Right twice, but never sure.",
    wins: ["Fold a paper roti into halves, quarters and eighths", "Find three ways to show one half", "Teach it to someone younger"],
  },
  safety: [
    "Only a parent can book a class",
    "You can sit in on any class, at any time",
    "No private chat between tutor and child",
    "Nothing is recorded unless you agree first",
    "We never compare your child with another child",
  ],
};

export const freeClass = {
  title: "Your first class is free",
  items: [
    { what: "We find the gap", note: "A live one-to-one class with your child. You can sit in." },
    { what: "You get the result", note: "One plain page: what is strong, the gap to fill first, and three small wins." },
    { what: "You decide", note: "No payment details to book. We tell you the fee before any second class, and you can stop there." },
  ],
};

export const faq = {
  title: "Questions parents ask",
  items: [
    { q: "Will this help school marks?", a: "That is the goal. We start from your child’s last test, fix the gap behind the lost marks, and practise the current chapter. No honest tutor can promise a mark or a date, so we show you each gap as it closes, and you compare the next school test yourself." },
    { q: "What if my child doesn’t like it?", a: "The first class is free and there is no package, so you can stop after it." },
    { q: "What does it cost after the free class?", a: "We tell you the fee before you book a second class, so you can decide with no pressure. Nothing is charged until you say yes." },
    { q: "Will my child be embarrassed?", a: "There is no timer, no red cross and no score. “I’m not sure yet” is always an allowed answer." },
    { q: "Will it clash with how school teaches?", a: "We work from your child’s own textbook and last test. Hands-on pictures come first so that the school method makes sense." },
    { q: "Who is the teacher?", a: "A one-to-one tutor with an engineering and competitive programming background. You can sit in on any class and judge for yourself." },
    { q: "We already have tuition. Should we stop?", a: "No need. Tuition can cover the syllabus while we fix the base under it." },
    { q: "Which classes and boards?", a: "Class 3 to 8. The older ideas we go back to, such as place value, division and fractions, are shared by every board." },
    { q: "Where do classes happen?", a: "Online only, one to one, on a video call with a shared whiteboard. A phone works, though a laptop or tablet is easier for the child." },
    { q: "Could it be something more than a gap?", a: "It could. We teach maths and do not diagnose. If your child panics in every subject, or seems unable to judge quantity at all, please speak to a doctor, a school counsellor or a learning specialist." },
  ],
};

export const book = {
  title: "Book the free first class",
  body: "Tell us three things. WhatsApp opens with your message ready, and you can read it before it goes.",
};
