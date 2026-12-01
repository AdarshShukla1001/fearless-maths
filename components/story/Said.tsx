"use client";

import { readTone, toneReply, type Tone } from "@/lib/story";
import s from "./Story.module.css";

const looks: Record<Tone, { fill: string; brow: string; mouth: string }> = {
  none: { fill: "#8CCBF7", brow: "", mouth: "M-9 12 H9" },
  heard: { fill: "#8CCBF7", brow: "", mouth: "M-9 11 Q0 16 9 11" },
  shame: { fill: "#A898EA", brow: "M-17 -12 L-5 -17 M17 -12 L5 -17", mouth: "M-8 15 Q0 8 8 15" },
  fear: { fill: "#8FB8F5", brow: "M-17 -13 L-5 -18 M17 -13 L5 -18", mouth: "M-10 13 Q-5 9 0 13 Q5 17 10 13" },
  bored: { fill: "#FFC83D", brow: "M-17 -14 H-3 M3 -14 H17", mouth: "M-7 13 H7" },
  avoid: { fill: "#EF5B4C", brow: "M-16 -17 L-4 -12 M16 -17 L4 -12", mouth: "M-8 14 Q0 7 8 14" },
  calm: { fill: "#2CC6A0", brow: "", mouth: "M-9 8 Q0 20 9 8" },
  crisis: { fill: "#8CCBF7", brow: "", mouth: "M-9 11 Q0 14 9 11" },
};
const spikes = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, r = i % 2 ? 24 : 29; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(" ");

export function Said({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const tone = readTone(value), l = looks[tone];
  return (
    <div className={s.said}>
      <label className={s.bubble}><span>“</span>
        <textarea id="said" value={value} maxLength={160} rows={3} placeholder="I can’t do this…" aria-label="Your child’s words about maths" onChange={(e) => onChange(e.target.value)} />
      </label>
      <div className={s.reply}>
        <svg viewBox="-36 -36 72 72" width="104" height="104" aria-hidden="true">
          <polygon points={spikes} fill={l.fill} stroke={l.fill} strokeWidth="6" strokeLinejoin="round" style={{ transition: "fill .3s, stroke .3s" }} />
          <circle cx="-9" cy="-6" r="8" fill="#fff" /><circle cx="9" cy="-6" r="8" fill="#fff" />
          <circle cx="-8" cy={tone === "shame" ? -3 : -5} r="3.8" fill="#16203c" /><circle cx="10" cy={tone === "shame" ? -3 : -5} r="3.8" fill="#16203c" />
          {l.brow && <path d={l.brow} stroke="#16203c" strokeWidth="3.4" strokeLinecap="round" />}
          <path d={l.mouth} fill="none" stroke="#16203c" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
        <p aria-live="polite">{tone === "crisis" ? "Thank you for telling us. Please press Next." : tone === "none" ? "Gappu is listening." : <><span>You could say</span>“{toneReply[tone]}”</>}</p>
      </div>
    </div>
  );
}
