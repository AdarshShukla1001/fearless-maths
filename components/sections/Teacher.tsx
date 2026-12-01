"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { teacher } from "@/content/landing";
import { Band } from "./Band";
import s from "./Teacher.module.css";

const stages = [
  { say: "47 × 8 looks nasty.", btn: "Break it" },
  { say: "Cut 47 into 40 and 7. Now both are easy.", btn: "Solve the easy bits" },
  { say: "320 and 56. Put them together: 376.", btn: "Start again" },
];

/** A to-scale picture of 47 x 8, split into 40 x 8 and 7 x 8. */
export function Teacher() {
  const [i, setI] = useState(0);
  return (
    <Band id="teacher" tone="white" title={teacher.title}>
      <div className={s.grid}>
        <div className={s.text}>
          {teacher.body.map((p) => <p key={p}>{p}</p>)}
          {site.tutorName && <p><b>{site.tutorName}</b></p>}
        </div>
        <div className={s.demo}>
          <svg viewBox="0 0 560 190" role="img" aria-label={stages[i].say} className={s.svg} data-i={i}>
            <g className={s.a}><rect x="20" y="30" width="400" height="120" rx="10" fill="#1C2B4F" />
              <text x="220" y="100" className={s.t} fill="#fff">{i === 0 ? "" : i === 1 ? "40 × 8" : "320"}</text></g>
            <g className={s.b}><rect x="420" y="30" width="70" height="120" rx="10" fill={i === 0 ? "#1C2B4F" : "#FFC83D"} />
              <text x="455" y="98" className={s.t} fill={i === 0 ? "#fff" : "#1C2B4F"} style={{ fontSize: 24 }}>{i === 0 ? "" : i === 1 ? "7 × 8" : "56"}</text></g>
            {i === 0 && <text x="255" y="102" className={s.t} fill="#fff" style={{ fontSize: 44 }}>47 × 8</text>}
          </svg>
          <p className={s.say} aria-live="polite">{stages[i].say}</p>
          <button type="button" className="btn-plain" onClick={() => setI((i + 1) % 3)}>{stages[i].btn}</button>
        </div>
      </div>
    </Band>
  );
}
