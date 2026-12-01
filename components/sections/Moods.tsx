"use client";

import Link from "next/link";
import { useState } from "react";
import { Scene } from "@/components/three/Scene";
import { check, moods } from "@/content/landing";
import { Band } from "./Band";
import s from "./Moods.module.css";

export function Moods() {
  const [i, setI] = useState(0);
  const m = moods.items[i];
  return (
    <Band id="moods" tone="mist" title={moods.title} lead={moods.body}>
      <div className={s.grid}>
        <div className={s.pick} role="group" aria-label="What you see at home">
          {moods.items.map((x, j) => (
            <button key={x.id} type="button" aria-pressed={i === j} onClick={() => setI(j)}><b>{x.sign}</b><span>{x.name}</span></button>
          ))}
        </div>
        <Scene name="mood" state={i} className={s.scene} alt={`${m.name}, a furry monster. ${m.sign}`} />
        <div className={s.card} aria-live="polite">
          <p className={s.parent}>{m.parent}</p><h3>What is really going on</h3><p>{m.why}</p>
          <h3>Say this tonight</h3><p className={s.quote}>“{m.tip}”</p>
          <Link href={check.href}>{check.label}</Link>
        </div>
      </div>
      <p className={s.src}><a href={moods.source.href} rel="noopener">{moods.source.label}</a></p>
    </Band>
  );
}
