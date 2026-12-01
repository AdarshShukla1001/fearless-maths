"use client";
import { useState } from "react";
import { GappuFace } from "./GappuFace";
import s from "./Toys.module.css";

const name = (n: number) => (n === 1 ? "The whole roti" : `1/${n}`);
function Pie({ n, cx, color }: { n: number; cx: number; color: string }) {
  const R = 88, cy = 118, slices = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 - Math.PI / n, a1 = a0 + (Math.PI * 2) / n, mid = (a0 + a1) / 2, out = i === 0 && n > 1 ? 18 : 0;
    const dx = Math.cos(mid) * out, dy = Math.sin(mid) * out;
    const d = n === 1 ? `M${cx - R} ${cy} A${R} ${R} 0 1 1 ${cx + R} ${cy} A${R} ${R} 0 1 1 ${cx - R} ${cy}Z`
      : `M${cx} ${cy} L${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} A${R} ${R} 0 ${n === 1 ? 1 : 0} 1 ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}Z`;
    slices.push(<path key={i} d={d} transform={`translate(${dx} ${dy})`} fill={i === 0 ? color : "#F0CB8E"} stroke="#B97B36" strokeWidth="3" strokeLinejoin="round" style={{ transition: "transform .3s" }} />);
  }
  const spots = [[-38, 20], [22, 44], [44, -8], [-10, -46], [-52, -18], [8, 8]];
  return <g>{slices}<g pointerEvents="none">{spots.map(([x, y], i) => <ellipse key={i} cx={cx + x} cy={cy + y} rx="9" ry="6" fill="#A9682A" opacity=".35" />)}</g></g>;
}
export function Roti() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(6);
  const same = a === b, big = a < b ? a : b, small = a < b ? b : a;
  const say = same ? "Same cuts, same size. Change one roti." : `${name(big)} is bigger than ${name(small)}. More cuts make smaller pieces.`;
  const ctl = (v: number, set: (n: number) => void, l: string) => (
    <div className={s.step}><button type="button" aria-label={`Fewer cuts, ${l} roti`} disabled={v <= 1} onClick={() => set(v - 1)}>−</button><span>{v} {v === 1 ? "piece" : "pieces"}</span><button type="button" aria-label={`More cuts, ${l} roti`} disabled={v >= 10} onClick={() => set(v + 1)}>+</button></div>
  );
  return (
    <div className={s.toy}>
      <svg viewBox="0 0 480 236" role="img" aria-label={say}><Pie n={a} cx={120} color="#FF9A3D" /><Pie n={b} cx={360} color="#2CC6A0" /><GappuFace happy x={240} y={196} scale={0.9} /></svg>
      <div className={s.row}>{ctl(a, setA, "first")}{ctl(b, setB, "second")}</div>
      <p className={s.say} aria-live="polite">{say}</p>
    </div>
  );
}
