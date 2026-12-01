"use client";
import { useState } from "react";
import s from "./Toys.module.css";

const tags = [{ t: "0.35", n: 35 }, { t: "0.4", n: 40 }, { t: "0.09", n: 9 }];
const order = [9, 35, 40];
export function Coins() {
  const [got, setGot] = useState<number[]>([]);
  const [show, setShow] = useState(false);
  const [miss, setMiss] = useState(false);
  const done = got.length === 3;
  const pick = (n: number) => { if (got.includes(n)) return; if (order[got.length] === n) { setGot([...got, n]); setMiss(false); if (got.length === 2) setShow(true); } else { setMiss(true); setShow(true); } };
  const say = done ? "0.09, then 0.35, then 0.4. More digits does not mean more money." : miss ? "Look at the squares. Which picture is the smallest one left?" : got.length ? "Yes. Which is the next smallest?" : "Tap the smallest price first. Careful, one is sneaky.";
  return (
    <div className={s.toy}>
      <div className={s.tags}>
        {tags.map((x) => (
          <button key={x.n} type="button" className={s.tag} data-got={got.includes(x.n) || undefined} onClick={() => pick(x.n)} aria-label={`${x.t} rupees${got.includes(x.n) ? `, number ${got.indexOf(x.n) + 1}` : ""}`}>
            <b>₹{x.t}</b>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              {Array.from({ length: 100 }, (_, i) => { const col = Math.floor(i / 10), row = i % 10; return <rect key={i} x={col * 10 + 0.6} y={row * 10 + 0.6} width="8.8" height="8.8" rx="1.6" fill={show && i < x.n ? "#2CC6A0" : "#E3ECF8"} />; })}
            </svg>
            <span>{got.includes(x.n) ? got.indexOf(x.n) + 1 : "?"}</span>
          </button>
        ))}
      </div>
      <div className={s.row}><button type="button" className={s.b} onClick={() => setShow(!show)}>{show ? "Hide the squares" : "Show me in squares"}</button><button type="button" className={s.b} onClick={() => { setGot([]); setShow(false); setMiss(false); }}>Start again</button></div>
      <p className={s.say} aria-live="polite">{say}</p>
    </div>
  );
}
