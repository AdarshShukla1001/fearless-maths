"use client";

import { GappuFace } from "@/components/toys/GappuFace";
import { blocksFor, nextFirmness, shaken, type Firmness } from "@/lib/story";
import s from "./Story.module.css";

type T = Record<string, Firmness>;

/** Press a block to change it. Everything resting on a weak block leans. `glow` marks the first guess. */
export function Tower({ grade, value, onChange, glow }: { grade: number; value: T; onChange?: (v: T) => void; glow?: string }) {
  const here = blocksFor(grade), lean = shaken(value, grade);
  const floors = [...new Set(here.map((b) => b.row))].sort((a, b) => b - a);
  return (
    <div className={s.tower} role="group" aria-label="Tower of maths ideas">
      {floors.map((f) => (
        <div key={f} className={s.floor}>
          {here.filter((b) => b.row === f).map((b) => {
            const st = value[b.id] ?? "firm", shows = st === "firm" && lean.has(b.id) ? "leaning" : st;
            const inside = <><span>{b.label}</span><small>{shows}</small>{st === "missing" && <svg viewBox="-28 -28 56 56" width="34" height="34" aria-hidden="true"><GappuFace happy={false} /></svg>}</>;
            return onChange
              ? <button key={b.id} type="button" className={s.block} data-st={shows} onClick={() => onChange({ ...value, [b.id]: nextFirmness[st] })} aria-label={`${b.label}: ${shows}. Press to make it ${nextFirmness[st]}.`}>{inside}</button>
              : <div key={b.id} className={s.block} data-st={shows} data-glow={glow === b.id || undefined}>{inside}{glow === b.id && <em>Look here first</em>}</div>;
          })}
        </div>
      ))}
    </div>
  );
}
