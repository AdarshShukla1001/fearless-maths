"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { emptyStory, eveningSays, homeTestSays, maxGrade, minGrade, readEvening, readHomeTest, readTone, type Story } from "@/lib/story";
import { EveningLine } from "./EveningLine";
import { Goal } from "./Goal";
import { HomeTest } from "./HomeTest";
import { Outcome } from "./Outcome";
import { Said } from "./Said";
import { Tower } from "./Tower";
import s from "./Story.module.css";

const start = { evening: [50, 50, 50, 50], homeTest: { home: 5, test: 5 }, goal: { last: 50, hope: 60, weeks: 6 } };
const grades = Array.from({ length: maxGrade - minGrade + 1 }, (_, i) => minGrade + i);
const END = 5;

/** The story stays in this tab's memory. Nothing is stored or sent until the parent chooses to. */
export function MathsStory() {
  const [st, setSt] = useState<Story>(emptyStory);
  const [i, setI] = useState(-1);
  const [nudge, setNudge] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [i]);
  const to = (n: number) => { moved.current = true; setNudge(""); setI(n); };
  const put = (part: Partial<Story>) => { setNudge(""); setSt({ ...st, ...part }); };
  const restart = () => { setSt(emptyStory); to(-1); };

  if (i < 0) {
    const g = st.grade;
    return (
      <div className={s.wrap}>
        <h1 ref={heading} tabIndex={-1}>Draw your child’s maths story</h1>
        <p className={s.big}>Five things to drag, build and write. About two minutes, no tick boxes. You get a first guess, a sentence for tonight and three small wins.</p>
        <form className={s.form} onSubmit={(e) => { e.preventDefault(); if (g) to(0); else setNudge("Slide to your child’s class first."); }}>
          <div className={s.ruler}>
            <label htmlFor="grade">Your child’s class<output htmlFor="grade">{g ? `Class ${g}` : "Slide to choose"}</output></label>
            <div className={s.stick}>
              <input id="grade" type="range" min={minGrade} max={maxGrade} step={1} value={g ?? 5} data-empty={!g || undefined} aria-valuetext={g ? `Class ${g}` : "Not chosen"}
                onChange={(e) => put({ grade: +e.target.value })} onPointerUp={(e) => put({ grade: +e.currentTarget.value })}
                onKeyDown={(e) => { if (!g && (e.key === " " || e.key === "Enter")) { e.preventDefault(); put({ grade: 5 }); } }} />
              <div aria-hidden="true">{grades.map((n) => <span key={n} data-on={g === n || undefined}>{n}</span>)}</div>
            </div>
          </div>
          <div className={s.nav}><button type="submit" className="btn">Start drawing</button></div>
          <p role="status" className={s.nudge}>{nudge}</p>
        </form>
        <p className={s.soft}>We do not ask for your child’s name. Everything stays in this tab unless you choose to send it.</p>
      </div>
    );
  }

  // Safety before anything else: no result and no booking if the words point to self-harm.
  if (i > 3 && readTone(st.said) === "crisis") return <Help heading={heading} onBack={() => to(3)} />;

  if (i >= END) return <Outcome story={st} heading={heading} onBack={() => to(END - 1)} onRestart={restart} />;

  const steps: { title: string; help: string; done: boolean; ask: string; skip: () => void; body: ReactNode; extra?: ReactNode; live?: string }[] = [
    { title: "Draw a maths evening", help: "Drag each point. Higher is calmer, lower is more upset.", done: Boolean(st.evening), ask: "Drag a point first, or choose Not sure.",
      skip: () => put({ evening: null }), live: st.evening ? eveningSays[readEvening(st.evening)] : "",
      body: <EveningLine value={st.evening ?? start.evening} onChange={(evening) => put({ evening })} /> },
    { title: "Home and test", help: "Out of ten sums from the same chapter, how many come out right? Slide along each row.", done: Boolean(st.homeTest), ask: "Slide a row first, or choose Not sure.",
      skip: () => put({ homeTest: null }), live: st.homeTest ? homeTestSays[readHomeTest(st.homeTest)] : "",
      body: <HomeTest value={st.homeTest ?? start.homeTest} onChange={(homeTest) => put({ homeTest })} /> },
    { title: "Rebuild their tower", help: "Press a block to make it firm, wobbly or missing. Watch what rests on it.", done: Boolean(st.tower), ask: "Press a block first, or choose All firm or Not sure.",
      skip: () => put({ tower: null }), body: <Tower grade={st.grade ?? maxGrade} value={st.tower ?? {}} onChange={(tower) => put({ tower })} />,
      extra: <button type="button" className={`btn-plain ${s.all}`} onClick={() => put({ tower: {} })}>All firm</button>, live: st.tower && !Object.values(st.tower).some((x) => x !== "firm") ? "Every block is firm." : "" },
    { title: "What did they say?", help: "Type the last thing your child said about maths, in any words. It stays on this device and is never sent.", done: Boolean(st.said.trim()), ask: "Type a few words first, or choose Not sure.",
      skip: () => { if (readTone(st.said) !== "crisis") put({ said: "" }); }, body: <Said value={st.said} onChange={(said) => put({ said })} /> },
    { title: "Set the goal", help: "Slide to the last mark, the mark you hope for, and the next test.", done: Boolean(st.goal), ask: "Move a slider first, or choose Not sure.",
      skip: () => put({ goal: null }), body: <Goal value={st.goal ?? start.goal} onChange={(goal) => put({ goal })} /> },
  ];

  const q = steps[i];
  return (
    <div className={s.wrap}>
      <div className={s.progress}>
        <span>{i + 1} of {steps.length}</span>
        <div aria-hidden="true">{steps.map((x, n) => <i key={x.title} data-on={n <= i || undefined} />)}</div>
      </div>
      <div className={s.head}><h1 ref={heading} tabIndex={-1}>{q.title}</h1><p className={s.soft}>{q.help}</p></div>
      <div className={s.stage}>{q.body}{q.extra}{q.live !== undefined && <p className={s.live} aria-live="polite">{q.live}</p>}</div>
      <div className={s.nav}>
        <button type="button" className="btn-plain" onClick={() => to(i - 1)}>Back</button>
        <button type="button" className="btn-plain" onClick={() => { q.skip(); to(i + 1); }}>Not sure</button>
        <button type="button" className="btn" onClick={() => (q.done ? to(i + 1) : setNudge(q.ask))}>{i === END - 1 ? "See the story" : "Next"}</button>
      </div>
      <p role="status" className={s.nudge}>{nudge}</p>
    </div>
  );
}

function Help({ heading, onBack }: { heading: RefObject<HTMLHeadingElement | null>; onBack: () => void }) {
  return (
    <div className={s.wrap}>
      <h1 ref={heading} tabIndex={-1}>Please talk to someone today</h1>
      <p className={s.big}>Some of those words can mean a child is thinking about hurting themselves. Stay with them, and call one of these free lines. They are for parents too.</p>
      <ul className={s.lines}>
        <li><b>Tele MANAS</b><a href="tel:14416">14416</a></li>
        <li><b>Childline</b><a href="tel:1098">1098</a></li>
        <li><b>Emergency</b><a href="tel:112">112</a></li>
      </ul>
      <p>Maths can wait. If we misread the words, you can go back and change them.</p>
      <button type="button" className="btn-plain" onClick={onBack}>Go back</button>
    </div>
  );
}
