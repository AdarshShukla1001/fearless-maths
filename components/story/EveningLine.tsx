"use client";

import { useRef } from "react";
import { moments } from "@/lib/story";
import s from "./Story.module.css";

const W = 360, H = 260, TOP = 22, BOT = 238;
const x = (i: number) => 45 + i * 90;
const y = (v: number) => BOT - (v / 100) * (BOT - TOP);

/** Four points the parent drags up for calm and down for upset. `still` draws it for the result. */
export function EveningLine({ value, onChange, still = false }: { value: number[]; onChange?: (v: number[]) => void; still?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef(-1);
  const set = (i: number, v: number) => onChange?.(value.map((o, j) => (j === i ? Math.max(0, Math.min(100, Math.round(v))) : o)));
  const at = (clientY: number) => { const r = svg.current!.getBoundingClientRect(); return ((BOT - ((clientY - r.top) / r.height) * H) / (BOT - TOP)) * 100; };
  const word = (v: number) => (v >= 66 ? "calm" : v <= 34 ? "upset" : "in between");
  return (
    <div className={s.evening}>
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role={still ? "img" : "group"} aria-label={still ? `Evening line: ${moments.map((m, i) => `${m}, ${word(value[i])}`).join("; ")}.` : "How calm your child feels at each moment"}>
        <rect x="4" y="6" width={W - 8} height="78" rx="12" fill="var(--green-soft)" />
        <rect x="4" y={H - 84} width={W - 8} height="78" rx="12" fill="var(--clay-soft)" />
        <text x="14" y="27" className={s.zone} fill="var(--green)">Calm</text>
        <text x="14" y={H - 15} className={s.zone} fill="var(--clay)">Upset</text>
        <polyline points={value.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        {value.map((v, i) => still ? <circle key={i} cx={x(i)} cy={y(v)} r="9" fill="var(--sun)" stroke="var(--ink)" strokeWidth="3" /> : (
          <g key={i} className={s.point} role="slider" tabIndex={0} aria-label={moments[i]} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} aria-valuetext={word(v)} aria-orientation="vertical"
            transform={`translate(${x(i)} ${y(v)})`}
            onPointerDown={(e) => { drag.current = i; e.currentTarget.setPointerCapture(e.pointerId); set(i, v); }}
            onPointerMove={(e) => { if (drag.current === i) set(i, at(e.clientY)); }}
            onPointerUp={() => { drag.current = -1; }} onPointerCancel={() => { drag.current = -1; }}
            onKeyDown={(e) => {
              const step = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5, PageUp: 20, PageDown: -20 }[e.key];
              const to = e.key === "Home" ? 0 : e.key === "End" ? 100 : step ? v + step : null;
              if (to !== null) { e.preventDefault(); set(i, to); }
            }}>
            <circle r="30" fill="transparent" /><circle className={s.knob} r="17" />
            <path d="M-5 -3 L0 -8 L5 -3 M-5 3 L0 8 L5 3" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </svg>
      <ol aria-hidden="true">{moments.map((m) => <li key={m}>{m}</li>)}</ol>
    </div>
  );
}
