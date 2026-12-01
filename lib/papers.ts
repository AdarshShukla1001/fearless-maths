/** Sample test papers for the hero. Every child is invented. Three mistakes a parent can tap, one paper per class. */

export type Mistake = {
  /** What the child wrote, and what it should be. */
  wrote: string; right: string; marks: number;
  happened: string; gap: string;
  /** The class where this idea is usually first met. Boards differ, so the page says "around". */
  from: number;
  step: string;
};

export const papers: Record<string, [Mistake, Mistake, Mistake]> = {
  5: [
    { wrote: "0.5 + 0.25 = 0.30", right: "0.75", marks: 2, happened: "Added 5 and 25 as whole numbers.", gap: "Place value", from: 4, step: "Use a 50 paise and a 25 paise coin, then write the sum." },
    { wrote: "Area of 6 cm by 4 cm = 20 cm²", right: "24 cm²", marks: 3, happened: "Walked around the edge instead of filling the inside.", gap: "Area and perimeter", from: 4, step: "Cover it with square tiles and count the rows." },
    { wrote: "3/4 is smaller than 3/8", right: "3/4 is bigger", marks: 2, happened: "Thought a bigger bottom number means a bigger piece.", gap: "Equal parts", from: 4, step: "Cut two rotis and hold the pieces together." },
  ],
  6: [
    { wrote: "7 − 2 × 3 = 15", right: "1", marks: 2, happened: "Worked left to right, so 7 − 2 came first.", gap: "Order of operations", from: 5, step: "Tell it as a story: ₹7, then buy 2 pens at ₹3 each." },
    { wrote: "25% of 40 = 25", right: "10", marks: 2, happened: "Read 25% as the number 25.", gap: "Parts of a whole", from: 4, step: "Split 40 counters into four equal piles." },
    { wrote: "20 sweets in 2 : 3 is 2 and 3", right: "8 and 12", marks: 3, happened: "Wrote the ratio down instead of sharing the sweets.", gap: "Equal sharing", from: 4, step: "Make five equal bags first, then hand out 2 and 3." },
  ],
  7: [
    { wrote: "1/2 + 1/3 = 2/5", right: "5/6", marks: 3, happened: "Added the tops, then the bottoms.", gap: "Equal parts", from: 5, step: "Fold paper into sixths and shade both." },
    { wrote: "−4 − 3 = −1", right: "−7", marks: 2, happened: "Moved the wrong way along the number line.", gap: "Negative numbers", from: 6, step: "Use a lift: start at −4 and go down 3 floors." },
    { wrote: "2x + 6 = 14, so x = 10", right: "x = 4", marks: 3, happened: "Added the 6 when it had to be taken away.", gap: "Keeping both sides equal", from: 6, step: "Use a balance and take 6 off each side." },
  ],
  8: [
    { wrote: "(−3) × (−4) = −12", right: "12", marks: 1, happened: "Kept the minus sign from habit.", gap: "Multiplying negatives", from: 7, step: "Follow the pattern down: 2 × (−4), 1 × (−4), 0 × (−4)…" },
    { wrote: "Bought ₹80, sold ₹100: profit 20%", right: "25%", marks: 3, happened: "Compared with the selling price.", gap: "Percent of what", from: 7, step: "Draw the ₹80 bar first, then lay the profit on it." },
    { wrote: "2^3 × 2^2 = 2^6", right: "2^5", marks: 2, happened: "Multiplied the powers.", gap: "What a power means", from: 7, step: "Write out every 2 and count them." },
  ],
  9: [
    { wrote: "√(9 + 16) = 3 + 4 = 7", right: "5", marks: 2, happened: "Took each root on its own.", gap: "Squares and roots", from: 8, step: "Draw the squares on a 3, 4, 5 triangle." },
    { wrote: "3(x − 2) = 3x − 2", right: "3x − 6", marks: 2, happened: "Multiplied only the first part.", gap: "Brackets as area", from: 7, step: "Draw a rectangle 3 tall and label both parts." },
    { wrote: "y = 2x + 1 at x = −3 gives 7", right: "−5", marks: 3, happened: "Dropped the minus while putting in the number.", gap: "Negative numbers", from: 6, step: "Put brackets around every number that goes in." },
  ],
  10: [
    { wrote: "(x + 3)^2 = x^2 + 9", right: "x^2 + 6x + 9", marks: 2, happened: "Missed the two middle pieces.", gap: "Expanding as area", from: 8, step: "Draw the square and label all four parts." },
    { wrote: "Slope, (1, 2) to (3, 8): 2/6", right: "3", marks: 3, happened: "Turned rise and run upside down.", gap: "Straight-line graphs", from: 9, step: "Walk it: how far up for one step right?" },
    { wrote: "x^2 − 5x + 6 = 0, so x = −2, −3", right: "x = 2, 3", marks: 3, happened: "Found the right pair but lost the signs.", gap: "Signs in factors", from: 8, step: "Put each answer back in and see if it makes 0." },
  ],
};

export const paperGrades = Object.keys(papers);
export const marksLost = (grade: string) => papers[grade].reduce((n, m) => n + m.marks, 0);
