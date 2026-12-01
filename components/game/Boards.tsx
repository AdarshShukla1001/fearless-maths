"use client";

import type { CSSProperties, ReactNode } from "react";
import { GappuFace } from "./GappuFace";
import { num, side, type Exercise } from "@/lib/game";
import s from "./Game.module.css";

type P<K extends Exercise["kind"]> = { e: Extract<Exercise, { kind: K }>; v: number[]; set: (v: number[]) => void; locked: boolean; tilt: number };
const tidy = (n: number) => Math.round(n * 100) / 100;

function Stepper({ label, value, min, max, step = 1, set, locked, show = num(value) }: { label: string; value: number; min: number; max: number; step?: number; set: (n: number) => void; locked: boolean; show?: string }) {
  return (
    <div className={s.stepper} role="group" aria-label={label}>
      <span>{label}</span>
      <button type="button" aria-label={`${label}, less`} disabled={locked || value <= min} onClick={() => set(tidy(value - step))}>−</button>
      <output aria-live="polite">{show}</output>
      <button type="button" aria-label={`${label}, more`} disabled={locked || value >= max} onClick={() => set(tidy(value + step))}>+</button>
    </div>
  );
}

function Bar({ e, v, set, locked }: P<"bar">) {
  const n = e.pieces;
  return (
    <div className={s.boardCol}>
      <div className={s.bar} style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
        {Array.from({ length: n }, (_, i) => <i key={i} data-on={i < v[0] || undefined} />)}
        {/* Starts half a piece early, so tapping the fourth piece gives four and the far left gives none. */}
        <input id="g-bar" type="range" min={0} max={n} step={1} value={v[0]} disabled={locked} aria-label={`Pieces shaded, out of ${n}`} style={{ left: `${-50 / n}%`, width: `${100 + 50 / n}%` }} onChange={(x) => set([+x.target.value])} />
      </div>
      <p className={s.count}>{v[0]} of {n} pieces</p>
    </div>
  );
}

function Line({ e, v, set, locked }: P<"line">) {
  const at = (n: number) => `calc(14px + ${(n - e.min) / (e.max - e.min)} * (100% - 28px))`;
  const marks = Array.from({ length: Math.round(e.max - e.min) + 1 }, (_, i) => e.min + i);
  return (
    <div className={s.boardCol}>
      <div className={s.line}>
        <svg className={s.rider} style={{ left: at(v[0]) }} viewBox="-26 -26 52 52" width="46" height="46" aria-hidden="true"><GappuFace happy={locked} /></svg>
        <b className={s.rail} />
        {marks.map((m) => <span key={m} style={{ left: at(m) }} data-big={m % 5 === 0 || e.max <= 5 || undefined}>{m % 5 === 0 || e.max <= 5 ? num(m) : ""}</span>)}
        {e.from !== undefined && <em style={{ left: at(e.from) }} aria-hidden="true" />}
        <input id="g-line" type="range" min={e.min} max={e.max} step={e.step} value={v[0]} disabled={locked} aria-label="Where Gappu stands" aria-valuetext={num(v[0])} onChange={(x) => set([tidy(+x.target.value)])} />
      </div>
      <Stepper label="Gappu is at" value={v[0]} min={e.min} max={e.max} step={e.step} locked={locked} set={(n) => set([n])} />
    </div>
  );
}

function Grid({ v, set, locked }: P<"grid">) {
  return (
    <div className={s.gridRow}>
      <div className={s.hundred} aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} data-on={i < v[0] || undefined} />)}</div>
      <div className={s.boardCol}>
        <p className={s.huge}>{v[0]}<small> of 100</small></p>
        <input id="g-grid" className={s.slider} type="range" min={0} max={100} step={1} value={v[0]} disabled={locked} aria-label="Squares shaded out of 100" onChange={(x) => set([+x.target.value])} />
        <div className={s.quick}>
          {[-10, -1, 1, 10].map((d) => <button key={d} type="button" disabled={locked} aria-label={`${d < 0 ? "Remove" : "Add"} ${Math.abs(d)}`} onClick={() => set([Math.max(0, Math.min(100, v[0] + d))])}>{d < 0 ? `−${-d}` : `+${d}`}</button>)}
        </div>
      </div>
    </div>
  );
}

function Balance({ e, v, set, locked, tilt }: P<"balance">) {
  return (
    <div className={s.boardCol}>
      <svg className={s.scale} viewBox="0 0 360 138" role="img" aria-label={`Scale with ${side(e.a, e.b)} on the left and ${side(e.c, e.d)} on the right`}>
        <path d="M180 62 L152 128 H208 Z" fill="var(--sun)" />
        <g style={{ transform: `rotate(${tilt * 7}deg)`, transformOrigin: "180px 62px", transition: "transform .45s cubic-bezier(.3,1.6,.5,1)" }}>
          <rect x="22" y="56" width="316" height="11" rx="5.5" fill="var(--ink)" />
          {[[88, side(e.a, e.b)], [272, side(e.c, e.d)]].map(([x, t]) => <g key={x}><rect x={+x - 66} y="8" width="132" height="46" rx="10" fill="#fff" stroke="var(--ink)" strokeWidth="2.5" /><text x={x} y="39" className={s.eq}>{t}</text></g>)}
        </g>
        <circle cx="180" cy="62" r="9" fill="var(--ink)" />
      </svg>
      <Stepper label="x =" value={v[0]} min={-12} max={12} locked={locked} set={(n) => set([n])} />
    </div>
  );
}

function Rect({ e, v, set, locked }: P<"rect">) {
  const u = 17, [w, h] = v;
  return (
    <div className={s.gridRow}>
      <svg className={s.paper} viewBox="-2 -2 210 210" role="img" aria-label={`Rectangle ${w} by ${h}`}>
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * u} 0 V${12 * u} M0 ${i * u} H${12 * u}`} stroke="var(--line)" strokeWidth="1" />)}
        <rect x="0" y={(12 - h) * u} width={w * u} height={h * u} rx="3" fill="var(--sun)" stroke="var(--ink)" strokeWidth="3" style={{ transition: "all .15s" }} />
        <text x={(w * u) / 2} y={(12 - h) * u + (h * u) / 2 + 6} className={s.eq}>{w} × {h}</text>
      </svg>
      <div className={s.boardCol}>
        {["Across", "Up"].map((l, i) => (
          <label key={l} className={s.rangeRow} htmlFor={`g-rect-${i}`}><span>{l}<output>{v[i]}</output></span>
            <input id={`g-rect-${i}`} className={s.slider} type="range" min={1} max={e.max} step={1} value={v[i]} disabled={locked} onChange={(x) => set(v.map((o, j) => (j === i ? +x.target.value : o)))} />
          </label>
        ))}
      </div>
    </div>
  );
}

function Graph({ e, v, set, locked }: P<"graph">) {
  const u = 20, [m, c] = v, X = (x: number) => 110 + x * u, Y = (y: number) => 110 - y * u;
  return (
    <div className={s.gridRow}>
      <svg className={s.paper} viewBox="0 0 220 220" role="img" aria-label={`Line y = ${side(m, c)}. Stars at ${e.points.map(([x, y]) => `${num(x)}, ${num(y)}`).join(" and ")}.`}>
        <clipPath id="g-clip"><rect x="4" y="4" width="212" height="212" /></clipPath>
        {Array.from({ length: 11 }, (_, i) => i - 5).map((i) => <path key={i} d={`M${X(i)} 4 V216 M4 ${Y(i)} H216`} stroke={i ? "var(--line)" : "var(--edge)"} strokeWidth={i ? 1 : 2.5} />)}
        <path d={`M${X(-6)} ${Y(-6 * m + c)} L${X(6)} ${Y(6 * m + c)}`} stroke="var(--ink)" strokeWidth="4" clipPath="url(#g-clip)" />
        {e.points.map(([x, y]) => { const on = m * x + c === y; return <path key={x} transform={`translate(${X(x)} ${Y(y)}) scale(${on ? 1.25 : 1})`} d="M0 -11 L3.2 -3.6 L11 -3 L5 2.2 L7 10 L0 5.8 L-7 10 L-5 2.2 L-11 -3 L-3.2 -3.6 Z" fill={on ? "var(--green)" : "var(--sun)"} stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />; })}
      </svg>
      <div className={s.boardCol}>
        <p className={s.eqLine}>y = {side(m, c)}</p>
        <Stepper label="m, tilt" value={m} min={-4} max={4} locked={locked} set={(n) => set([n, c])} />
        <Stepper label="c, slide" value={c} min={-4} max={4} locked={locked} set={(n) => set([m, n])} />
      </div>
    </div>
  );
}

function Pad({ e, v, set, locked }: P<"pad">) {
  const t = e.triangle;
  const field = (
    <label className={s.padRow} htmlFor="g-pad"><span className={s.hide}>Your answer</span>
      <input id="g-pad" type="text" inputMode="numeric" autoComplete="off" maxLength={4} value={v.length ? String(v[0]) : ""} disabled={locked} placeholder="?" onChange={(x) => { const d = x.target.value.replace(/\D/g, ""); set(d ? [+d] : []); }} />
      {e.unit && <b>{e.unit}</b>}
    </label>
  );
  if (!t) return <div className={s.boardCol}>{field}</div>;
  const lab = (x: number, y: number, txt: string) => <text x={x} y={y} className={s.eq} fill={txt === "?" ? "var(--clay)" : undefined}>{txt}</text>;
  return (
    <div className={s.gridRow}>
      <svg className={s.tri} viewBox="0 0 260 190" role="img" aria-label={`Right-angled triangle. ${Object.entries(t).map(([k, x]) => `${k} ${x}`).join(", ")}.`}>
        <path d="M36 152 H196 V36 Z" fill="var(--sun)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" /><path d="M180 152 V136 H196" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
        {t.base && lab(116, 182, t.base)}{t.height && lab(228, 104, t.height)}{t.slope && lab(84, 82, t.slope)}{t.angle && lab(88, 146, t.angle)}
      </svg>
      <div className={s.boardCol}>{field}</div>
    </div>
  );
}

export function Board(p: { e: Exercise; v: number[]; set: (v: number[]) => void; locked: boolean; tilt: number }) {
  const boards = { bar: Bar, line: Line, grid: Grid, balance: Balance, rect: Rect, graph: Graph, pad: Pad } as const;
  const B = boards[p.e.kind] as (x: typeof p) => ReactNode;
  return <div className={s.board} style={{ "--k": p.e.kind } as CSSProperties}>{<B {...p} />}</div>;
}
