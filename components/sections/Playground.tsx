"use client";

import { useState, type ComponentType } from "react";
import { Coins } from "@/components/toys/Coins";
import { Laddoo } from "@/components/toys/Laddoo";
import { Lift } from "@/components/toys/Lift";
import { Roti } from "@/components/toys/Roti";
import { Seesaw } from "@/components/toys/Seesaw";
import { play } from "@/content/landing";
import { Band } from "./Band";
import s from "./Playground.module.css";

const toys: { id: string; name: string; idea: string; C: ComponentType }[] = [
  { id: "roti", name: "Roti cutter", idea: "Fractions", C: Roti },
  { id: "lift", name: "Deep lift", idea: "Negative numbers", C: Lift },
  { id: "laddoo", name: "Laddoo tray", idea: "Times tables", C: Laddoo },
  { id: "seesaw", name: "See-saw", idea: "Algebra", C: Seesaw },
  { id: "coins", name: "Sneaky prices", idea: "Decimals", C: Coins },
];

export function Playground() {
  const [i, setI] = useState(0);
  const T = toys[i].C;
  return (
    <Band id="play" tone="play" title={play.title} lead={play.body}>
      <div className={s.box}>
        <div className={s.tabs} role="group" aria-label="Choose a toy">
          {toys.map((t, j) => <button key={t.id} type="button" aria-pressed={i === j} onClick={() => setI(j)}><b>{t.name}</b><span>{t.idea}</span></button>)}
        </div>
        <div className={s.stage}><T key={toys[i].id} /></div>
      </div>
    </Band>
  );
}
