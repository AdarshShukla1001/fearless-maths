"use client";

import { useRef, useState } from "react";
import { Jump } from "@/components/Jump";
import { Scene } from "@/components/three/Scene";
import { cta, moods } from "@/content/landing";
import { Band } from "./Band";
import s from "./Moods.module.css";

export function Moods() {
  const [i, setI] = useState(0);
  const m = moods.items[i];
  const card = useRef<HTMLDivElement>(null);
  const choose = (j: number) => {
    setI(j);
    // The answer sits below the cards on a phone, so bring it up.
    if (matchMedia("(max-width: 619px)").matches) requestAnimationFrame(() => card.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  };
  return (
    <Band id="moods" tone="mist" title={moods.title} lead={moods.body}>
      <div className={s.grid}>
        <div className={s.pick} role="group" aria-label="What you see at home">
          {moods.items.map((x, j) => (
            <button key={x.id} type="button" aria-pressed={i === j} onClick={() => choose(j)}><b>{x.sign}</b><span>{x.name}</span></button>
          ))}
        </div>
        <Scene name="mood" state={i} className={s.scene} alt={`${m.name}, a furry monster. ${m.sign}`} />
        <div ref={card} className={s.card} aria-live="polite">
          <p className={s.parent}>{m.parent}</p><h3>What is really going on</h3><p>{m.why}</p>
          <h3>Say this tonight</h3><p className={s.quote}>“{m.tip}”</p>
          <Jump href={cta.href}>{cta.label}</Jump>
        </div>
      </div>
      <p className={s.src}><a href={moods.source.href} rel="noopener">{moods.source.label}</a></p>
    </Band>
  );
}
