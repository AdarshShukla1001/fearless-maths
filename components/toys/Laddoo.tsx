"use client";
import { useState } from "react";
import s from "./Toys.module.css";

export function Laddoo() {
  const [r, setR] = useState(3);
  const [c, setC] = useState(5);
  const [turned, setTurned] = useState(false);
  const say = turned ? `Same laddoos, turned: ${r} × ${c} = ${r * c}. So ${c} × ${r} is ${r * c} too.` : `${r} ${r === 1 ? "row" : "rows"} of ${c} is ${r * c} laddoos.`;
  const size = 34, w = c * size + 24, h = r * size + 24, x0 = (480 - w) / 2, y0 = (250 - h) / 2;
  const ctl = (l: string, v: number, set: (n: number) => void, max: number) => (
    <div className={s.step}><button type="button" aria-label={`Fewer ${l}`} disabled={v <= 1} onClick={() => { set(v - 1); setTurned(false); }}>−</button><span>{v} {l}</span><button type="button" aria-label={`More ${l}`} disabled={v >= max} onClick={() => { set(v + 1); setTurned(false); }}>+</button></div>
  );
  return (
    <div className={s.toy}>
      <svg viewBox="0 0 480 250" role="img" aria-label={say}>
        <rect x={x0} y={y0} width={w} height={h} rx="16" fill="#DDE5F0" stroke="#A9B8D0" strokeWidth="4" style={{ transition: "all .3s" }} />
        {Array.from({ length: r * c }, (_, i) => {
          const cx = x0 + 12 + size / 2 + (i % c) * size, cy = y0 + 12 + size / 2 + Math.floor(i / c) * size;
          return <g key={i}><circle cx={cx} cy={cy} r="14.5" fill="#FFA51F" /><circle cx={cx - 4} cy={cy - 5} r="4" fill="#FFD27A" /><circle cx={cx + 5} cy={cy + 4} r="1.8" fill="#C86B08" /></g>;
        })}
      </svg>
      <div className={s.row}>{ctl(r === 1 ? "row" : "rows", r, setR, 6)}{ctl("in each", c, setC, 6)}<button type="button" className={s.b} onClick={() => { setR(c); setC(r); setTurned(true); }}>Turn the tray</button></div>
      <p className={s.say} aria-live="polite">{say}</p>
    </div>
  );
}
