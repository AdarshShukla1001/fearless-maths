"use client";
import { useState } from "react";
import { GappuFace } from "./GappuFace";
import s from "./Toys.module.css";

const X = 4;
/** x + 3 = 7. Keep both sides level until x is alone. */
export function Seesaw() {
  const [l, setL] = useState(3);
  const [r, setR] = useState(7);
  const diff = X + l - r, tilt = Math.max(-12, Math.min(12, diff * -4)), solved = l === 0 && r === X;
  const say = solved ? "Level, and x is alone. x = 4. You just solved x + 3 = 7!" : diff === 0 ? (l === 3 ? "x + 3 = 7, and it is level. Get x alone." : `Still level: x + ${l} = ${r}. Keep going.`) : diff > 0 ? "Tipped left. Take one off the left too." : "Tipped right. Take one off the right too.";
  const blocks = (n: number, cx: number, color: string) => Array.from({ length: n }, (_, i) => <rect key={i} x={cx + (i % 4) * 27 - 54} y={100 - Math.floor(i / 4) * 27} width="25" height="25" rx="6" fill={color} />);
  return (
    <div className={s.toy}>
      <svg viewBox="0 0 480 240" role="img" aria-label={say}>
        <polygon points="240,140 285,226 195,226" fill="#22335F" /><rect x="120" y="222" width="240" height="10" rx="5" fill="#22335F" />
        <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "240px 134px", transition: "transform .5s cubic-bezier(.3,1.6,.5,1)" }}>
          <rect x="24" y="126" width="432" height="15" rx="7" fill="#F4705F" />
          <rect x="46" y="72" width="56" height="54" rx="12" fill="#FFC02E" /><text x="74" y="108" className={s.x}>x</text>
          {blocks(l, 172, "#3A6BE0")}{blocks(r, 380, "#3A6BE0")}
        </g>
        <GappuFace happy={diff === 0} x={240} y={196} scale={0.82} />
      </svg>
      <div className={s.row}>
        <button type="button" className={s.b} disabled={l === 0} onClick={() => setL(l - 1)}>Take 1 off left</button>
        <button type="button" className={s.b} disabled={r === 0} onClick={() => setR(r - 1)}>Take 1 off right</button>
        <button type="button" className={s.b} onClick={() => { setL(3); setR(7); }}>Reset</button>
      </div>
      <p className={s.say} aria-live="polite">{say}</p>
    </div>
  );
}
