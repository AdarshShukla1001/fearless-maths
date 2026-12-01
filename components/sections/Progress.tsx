import { progress } from "@/content/landing";
import { Band } from "./Band";
import s from "./Proof.module.css";

export function Progress() {
  const r = progress.report;
  return (
    <Band id="progress" tone="mist" title={progress.title} lead={progress.body}>
      <div className={s.grid}>
        <figure>
          <div className={s.sheet}>
            <p className={s.head}><span>First class result</span><span>{r.who}</span></p>
            <h3>What is already strong</h3><p>{r.good}</p>
            <h3>The gap to fill first</h3><p className={s.gap}>{r.gap}</p>
            <h3>Three small wins for this week</h3><ul>{r.wins.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
          <figcaption>{progress.reportNote}</figcaption>
        </figure>
        <div className={s.safe}><h3>How we keep classes safe</h3><ul>{progress.safety.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
    </Band>
  );
}
