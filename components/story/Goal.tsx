"use client";

import { maxWeeks, readGoal } from "@/lib/story";
import s from "./Story.module.css";

type G = { last: number; hope: number; weeks: number };
const X0 = 62, GROUND = 186;
const h = (m: number) => 16 + (m / 100) * 130;

/** Two steps and the distance between them. The line is dotted because it is a hope, not a forecast. */
export function Goal({ value, onChange }: { value: G; onChange: (v: G) => void }) {
  const X1 = 130 + (value.weeks / maxWeeks) * 168;
  const sliders = [
    { id: "last", label: "Last mark", max: 100, min: 0, step: 1, out: `${value.last}%` },
    { id: "hope", label: "Hoped-for mark", max: 100, min: 0, step: 1, out: `${value.hope}%` },
    { id: "weeks", label: "Weeks to the next test", max: maxWeeks, min: 1, step: 1, out: `${value.weeks}` },
  ] as const;
  return (
    <div className={s.goal}>
      <svg viewBox="0 0 360 214" role="img" aria-label={`From ${value.last} percent to a hope of ${value.hope} percent in ${value.weeks} weeks`}>
        <path d={`M14 ${GROUND} H346`} stroke="var(--edge)" strokeWidth="3" strokeLinecap="round" />
        <rect x={X0 - 28} y={GROUND - h(value.last)} width="56" height={h(value.last)} rx="8" fill="var(--ink)" />
        <rect x={X1 - 28} y={GROUND - h(value.hope)} width="56" height={h(value.hope)} rx="8" fill="var(--sun)" />
        <path d={`M${X0 + 28} ${GROUND - h(value.last)} L${X1 - 28} ${GROUND - h(value.hope)}`} stroke="var(--soft)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
        <text x={X0} y={GROUND - h(value.last) - 9} className={s.mark}>{value.last}%</text>
        <text x={X1} y={GROUND - h(value.hope) - 9} className={s.mark}>{value.hope}%</text>
        <text x={X0} y={GROUND + 20} className={s.under}>last test</text>
        <text x={X1} y={GROUND + 20} className={s.under}>in {value.weeks} {value.weeks === 1 ? "week" : "weeks"}</text>
      </svg>
      <div className={s.sliders}>
        {sliders.map((r) => (
          <div key={r.id}>
            <label htmlFor={`goal-${r.id}`}>{r.label}<output htmlFor={`goal-${r.id}`}>{r.out}</output></label>
            <input id={`goal-${r.id}`} type="range" min={r.min} max={r.max} step={r.step} value={value[r.id]} onChange={(e) => onChange({ ...value, [r.id]: +e.target.value })} onPointerUp={() => onChange({ ...value })} />
          </div>
        ))}
      </div>
      <p className={s.live} aria-live="polite">{readGoal(value)}</p>
    </div>
  );
}
