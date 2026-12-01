"use client";

import { useEffect, useRef, useState } from "react";
import { Maths } from "@/components/Maths";
import { marksLost, paperGrades, papers } from "@/lib/papers";
import s from "./TestPaper.module.css";

const words = ["", "One", "Two", "Three"];

/** A sample paper. The parent taps a mistake and sees the older idea behind it. No sums to solve. */
export function TestPaper({ grade, onGrade, link }: { grade: string; onGrade: (g: string) => void; link: { href: string; label: string; outside: boolean } }) {
  const [open, setOpen] = useState<number[]>([]);
  const [last, setLast] = useState(-1);
  const why = useRef<HTMLLIElement>(null);
  // On a phone the explanation opens below the fold, so bring it up.
  useEffect(() => { if (last >= 0 && matchMedia("(max-width: 760px)").matches) why.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }, [last]);
  const list = papers[grade], all = open.length === list.length;
  const choose = (g: string) => { onGrade(g); setOpen([]); setLast(-1); };
  const tap = (i: number) => { setLast(last === i ? -1 : i); if (!open.includes(i)) setOpen([...open, i]); };
  return (
    <div className={s.card}>
      <div className={s.top}>
        <h2>Where did the marks go?</h2>
        <p>Pick a class, then tap each mistake.</p>
        <div className={s.classes} role="group" aria-label="Class">
          {paperGrades.map((g) => <button key={g} type="button" aria-pressed={g === grade} aria-label={`Class ${g}`} onClick={() => choose(g)}>{g}</button>)}
        </div>
      </div>
      <div className={s.sheet}>
        <p className={s.head}><b>Maths test, Class {grade}</b><span>Sample, invented child</span></p>
        <ol>
          {list.map((m, i) => {
            const found = open.includes(i), shown = last === i;
            return (
              <li key={grade + i} ref={shown ? why : undefined}>
                <button type="button" className={s.line} data-found={found || undefined} aria-expanded={shown} aria-controls={`paper-${i}`} onClick={() => tap(i)}>
                  <span className={s.wrote}><Maths>{m.wrote}</Maths></span>
                  <small>{found ? "Gap found" : `${m.marks} ${m.marks === 1 ? "mark" : "marks"} lost`}</small>
                </button>
                <div id={`paper-${i}`} hidden={!shown} className={s.why}>
                  <p><b>What happened</b> {m.happened} It should be <span className={s.right}><Maths>{m.right}</Maths></span>.</p>
                  <p><b>The gap</b> {m.gap}, from around Class {m.from}.</p>
                  <p><b>First step in class</b> {m.step}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className={s.end}>
        <ol className={s.dots} aria-hidden="true">{list.map((_, i) => <li key={i} data-on={i < open.length || undefined} />)}</ol>
        <p role="status">{all ? <b>Three older ideas explain {marksLost(grade)} lost marks here.</b> : open.length ? `${words[open.length]} of three found.` : "Three mistakes to find."}</p>
        {all && <a href={link.href} {...(link.outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}>See this for your child’s paper</a>}
      </div>
    </div>
  );
}
