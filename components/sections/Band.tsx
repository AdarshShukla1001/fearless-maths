import type { ReactNode } from "react";
import s from "./Band.module.css";

export function Band({ id, tone, title, lead, children }: { id?: string; tone: "white" | "mist" | "play" | "ink"; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${s.band} ${s[tone]}`}>
      <div className={s.inner}>
        <h2>{title}</h2>
        {lead && <p className={s.lead}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
