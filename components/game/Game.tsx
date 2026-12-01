"use client";

import { useEffect, useRef, useState } from "react";
import { Jump } from "@/components/Jump";
import { Scene } from "@/components/three/Scene";
import { cta } from "@/content/landing";
import { badge, classes, feedback, isRight, LEVELS, makeRound, starsFor, type Exercise, type Grade } from "@/lib/game";
import { Maths } from "@/components/Maths";
import { Board } from "./Boards";
import s from "./Game.module.css";

type Step = "pick" | "play" | "solved" | "place" | "won";
type Play = { grade: Grade; round: Exercise[]; at: number; v: number[]; misses: number; hinted: boolean; shown: boolean; note: string; tilt: number; stars: number[] };

const Star = ({ on }: { on: boolean }) => <svg viewBox="-12 -12 24 24" width="20" height="20" aria-hidden="true"><path d="M0 -10 L3 -3.3 L10 -2.8 L4.6 2 L6.4 9.2 L0 5.3 L-6.4 9.2 L-4.6 2 L-10 -2.8 L-3 -3.3 Z" fill={on ? "var(--sun)" : "#fff"} stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" /></svg>;
const total = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** Five exercises steady the tower, then the last block goes home. Everything lives in this tab's memory. */
export function Game() {
  const [step, setStep] = useState<Step>("pick");
  const [p, setP] = useState<Play | null>(null);
  const [cheer, setCheer] = useState({ n: 0, ok: true });
  const head = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => { if (moved.current) head.current?.focus({ preventScroll: true }); }, [step, p?.at, p?.grade]);

  const fresh = (round: Exercise[], at: number) => ({ at, v: round[at].start, misses: 0, hinted: false, shown: false, note: "", tilt: 0 });
  const begin = (grade: Grade) => { moved.current = true; box.current?.scrollIntoView({ block: "nearest" }); const round = makeRound(grade, Date.now()); setP({ grade, round, stars: [], ...fresh(round, 0) }); setStep("play"); };
  const react = (ok: boolean) => setCheer((c) => ({ n: c.n + 1, ok }));
  const solved = p ? p.stars.length : 0;
  const state = step === "won" ? 6 : step === "place" ? 5 : Math.min(solved, 4);

  const check = () => {
    if (!p) return;
    const e = p.round[p.at];
    if (isRight(e, p.v)) { react(true); setP({ ...p, stars: [...p.stars, starsFor(p.misses, p.hinted, p.shown)], note: "", tilt: 0 }); setStep("solved"); return; }
    if (e.kind === "pad" && !p.v.length) { setP({ ...p, note: feedback(e, p.v) }); return; }
    react(false);
    setP({ ...p, misses: p.misses + 1, note: feedback(e, p.v), tilt: e.kind === "balance" ? Math.sign(e.c * p.v[0] + e.d - (e.a * p.v[0] + e.b)) : 0 });
  };
  const show = () => { if (!p) return; const e = p.round[p.at]; setP({ ...p, v: e.answer, shown: true, note: "This is it. Press Check to use it.", tilt: 0 }); };
  const next = () => { if (!p) return; if (p.at + 1 >= LEVELS) setStep("place"); else { setP({ ...p, ...fresh(p.round, p.at + 1) }); setStep("play"); } };
  const drop = () => setStep((x) => (x === "place" ? "won" : x));
  const leave = () => { moved.current = true; setP(null); setStep("pick"); };

  const e = p?.round[p.at], earned = p?.stars[p.at];
  const alt = step === "won" ? "The tower stands straight and green Gappu jumps for joy." : step === "place" ? "The tower is almost steady. The Fractions block is ready to drop into the gap." : `A leaning tower of maths blocks with Gappu sitting in the gap. ${solved} of ${LEVELS} levels solved.`;

  return (
    <div ref={box} className={s.game} id="game">
      <div className={s.top}>
        <ol className={s.levels} aria-label={`Level ${Math.min(solved + 1, LEVELS)} of ${LEVELS}`}>
          {Array.from({ length: LEVELS }, (_, i) => <li key={i} data-on={i < solved || undefined} data-now={step === "play" && i === p?.at || undefined}>{i + 1}</li>)}
        </ol>
        <p className={s.score} aria-label={`${p ? total(p.stars) : 0} of ${LEVELS * 3} stars`}><Star on />{p ? total(p.stars) : 0}<small>/{LEVELS * 3}</small></p>
        {p && <button type="button" className={s.grade} onClick={leave}>Class {p.grade}<span className={s.hide}>, change class</span></button>}
      </div>
      <div className={s.view} data-small={step === "play" || step === "solved" || undefined}>
        <Scene name="hero" state={state} className={s.scene} cheer={cheer} onDrop={drop} alt={alt} />
      </div>
      <div className={s.panel}>
        {step === "pick" && (
          <>
            <h2 ref={head} tabIndex={-1}>Gappu broke the tower. Fix it in five.</h2>
            <p>Pick a class. Each sum you solve steadies it.</p>
            <div className={s.classes}>{classes.map((g) => <button key={g} type="button" onClick={() => begin(g)}><small>Class</small>{g}</button>)}</div>
          </>
        )}
        {e && p && (step === "play" || step === "solved") && (
          <form onSubmit={(x) => { x.preventDefault(); if (step === "play") check(); else next(); }}>
            <p className={s.skill}>{e.skill}</p>
            <h2 ref={head} tabIndex={-1}><Maths>{e.prompt}</Maths></h2>
            <Board key={p.at} e={e} v={p.v} locked={step === "solved"} tilt={p.tilt} set={(v) => setP({ ...p, v, note: "", tilt: 0 })} />
            <div className={s.note} role="status" data-good={step === "solved" || undefined}>
              {step === "solved" ? <><span className={s.won} aria-label={`${earned} of 3 stars`}>{[1, 2, 3].map((n) => <Star key={n} on={n <= (earned ?? 0)} />)}</span><span><Maths>{e.why}</Maths></span></> : <span><Maths>{p.note || (p.hinted ? e.hint : "")}</Maths></span>}
            </div>
            <div className={s.acts}>
              <button type="submit" className="btn">{step === "play" ? "Check" : p.at + 1 >= LEVELS ? "Final move" : "Next level"}</button>
              {step === "play" && !p.hinted && <button type="button" className="btn-plain" onClick={() => setP({ ...p, hinted: true, note: "" })}>Hint</button>}
              {step === "play" && p.hinted && p.note && <button type="button" className="btn-plain" onClick={() => setP({ ...p, note: "" })}>Hint again</button>}
              {step === "play" && p.misses >= 2 && !p.shown && <button type="button" className="btn-plain" onClick={show}>Show me</button>}
            </div>
          </form>
        )}
        {step === "place" && (
          <>
            <h2 ref={head} tabIndex={-1}>Final move: drop the Fractions block into the gap.</h2>
            <p>Drag it on the picture, or use the button.</p>
            <div className={s.acts}><button type="button" className="btn" onClick={drop}>Drop it in</button></div>
          </>
        )}
        {step === "won" && p && (
          <>
            <p className={s.badge}>{badge(total(p.stars))}</p>
            <h2 ref={head} tabIndex={-1}>Tower fixed with {total(p.stars)} of {LEVELS * 3} stars!</h2>
            <ul className={s.skills}>{p.round.map((x, i) => <li key={x.skill}><span>{x.skill}</span><span aria-label={`${p.stars[i]} of 3 stars`}>{[1, 2, 3].map((n) => <Star key={n} on={n <= p.stars[i]} />)}</span></li>)}</ul>
            <p className={s.soft}>Five sums cannot show the whole picture. The free class looks properly.</p>
            <div className={s.acts}><button type="button" className="btn-plain" onClick={() => begin(p.grade)}>New sums</button><button type="button" className="btn-plain" onClick={leave}>Another class</button><Jump className={s.book} href={cta.href}>{cta.label}</Jump></div>
          </>
        )}
      </div>
    </div>
  );
}
