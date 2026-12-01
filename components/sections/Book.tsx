"use client";

import { useState } from "react";
import { whatsappDisplay, whatsappLink } from "@/config/site";
import { Scene } from "@/components/three/Scene";
import { book, faq } from "@/content/landing";
import { bookingMessage, days, grades, times } from "@/lib/booking";
import { Band } from "./Band";
import s from "./Book.module.css";
import f from "./Faq.module.css";

function Chips({ legend, name, all, value, multi, label = (x) => x, onChange }: { legend: string; name: string; all: string[]; value: string[]; multi?: boolean; label?: (x: string) => string; onChange: (v: string[]) => void }) {
  return (
    <fieldset className={s.set}>
      <legend>{legend}</legend>
      <div>
        {all.map((x) => {
          const on = value.includes(x);
          return (
            <label key={x} className={s.chip} data-on={on || undefined}>
              <input type={multi ? "checkbox" : "radio"} name={name} checked={on} onChange={() => onChange(!multi ? [x] : on ? value.filter((v) => v !== x) : [...value, x])} />{label(x)}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Book() {
  const [grade, setGrade] = useState<string[]>([]);
  const [d, setD] = useState<string[]>([]);
  const [t, setT] = useState<string[]>([]);
  const [nudge, setNudge] = useState(false);
  const message = bookingMessage({ grade: grade[0] ?? "", days: d, times: t });
  const link = whatsappLink(message);
  return (
    <Band id="questions" tone="ink" title={faq.title}>
      <div className={f.list}>{faq.items.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>
      <div id="book" className={s.wrap}>
      <h2>{book.title}</h2>
      <p className={s.lead}>{book.body}</p>
      <div className={s.grid}>
        <div className={s.form}>
          <Chips legend="Your child’s class" name="b-grade" all={grades} value={grade} label={(x) => `Class ${x}`} onChange={(v) => { setGrade(v); setNudge(false); }} />
          <Chips legend="Days that suit you" name="b-days" all={days} value={d} multi onChange={setD} />
          <Chips legend="Time of day" name="b-time" all={times} value={t} multi onChange={setT} />
          <div className={s.go}>
            {link ? <a className="btn" href={link} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (!grade.length) { e.preventDefault(); setNudge(true); } }}>Send on WhatsApp</a> : <p>Bookings open soon.</p>}
            <p role="status">{nudge ? "Please choose your child’s class first." : ""}</p>
          </div>
          <p className={s.note}>The first class is free. Online only, and no payment details to book.{link && <> You can also message {whatsappDisplay}.</>}</p>
        </div>
        <Scene name="wave" state={0} className={s.scene} alt="Happy green Gappu waving" />
      </div>
      </div>
    </Band>
  );
}
