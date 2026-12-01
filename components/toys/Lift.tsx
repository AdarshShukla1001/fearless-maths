"use client";
import { useState } from "react";
import { GappuFace } from "./GappuFace";
import s from "./Toys.module.css";

const fmt = (n: number) => (n < 0 ? `−${-n}` : `${n}`);
export function Lift() {
  const [f, setF] = useState(2);
  const [line, setLine] = useState("You are on floor 2. Can you get to floor −3?");
  const go = (by: number) => {
    const to = Math.max(-4, Math.min(4, f + by));
    if (to === f) return setLine(f > 0 ? "That is the top floor." : "That is the lowest floor.");
    const step = to - f;
    setF(to);
    setLine(`${fmt(f)} ${step < 0 ? "−" : "+"} ${Math.abs(step)} = ${fmt(to)}${to === -3 ? ". You found floor −3!" : ""}`);
  };
  const H = 34, y = (n: number) => 20 + (4 - n) * H;
  return (
    <div className={s.toy}>
      <svg viewBox="0 0 480 336" role="img" aria-label={`Lift on floor ${fmt(f)}. ${line}`} className={s.tall}>
        <rect x="0" y="0" width="480" height={y(0) + H} rx="14" fill="#CFE6FF" /><rect x="0" y={y(0) + H} width="480" height={336 - y(0) - H} fill="#8A5A3A" />
        <rect x="0" y={y(0) + H - 5} width="480" height="10" fill="#2FAE72" />
        <rect x="150" y="12" width="190" height={H * 9 + 14} rx="10" fill="#fff" />
        {[4, 3, 2, 1, 0, -1, -2, -3, -4].map((n) => (
          <g key={n}><rect x="160" y={y(n) + 2} width="62" height={H - 4} rx="6" fill={n === f ? "#FFC02E" : n < 0 ? "#F3E3D6" : "#E7F0FD"} /><text x="191" y={y(n) + 24} className={s.num}>{fmt(n)}</text></g>
        ))}
        <rect x="232" y="18" width="98" height={H * 9 + 2} rx="8" fill="#22335F" />
        <g style={{ transform: `translateY(${y(f)}px)`, transition: "transform .6s cubic-bezier(.4,1.25,.5,1)" }}>
          <rect x="238" y="1" width="86" height={H - 2} rx="6" fill="#8FB8F5" /><GappuFace happy={f !== -3 ? f >= 0 : true} x={281} y={H / 2} scale={0.6} />
        </g>
      </svg>
      <div className={s.row}>
        <button type="button" className={s.b} onClick={() => go(3)}>Up 3</button><button type="button" className={s.b} onClick={() => go(1)}>Up 1</button>
        <button type="button" className={s.b} onClick={() => go(-1)}>Down 1</button><button type="button" className={s.b} onClick={() => go(-5)}>Down 5</button>
      </div>
      <p className={s.say} aria-live="polite">{line}</p>
    </div>
  );
}
