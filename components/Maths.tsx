import type { ReactNode } from "react";
import s from "./Maths.module.css";

/** Turns 2/3 into a stacked fraction and 2^3 into a raised power. */
export function Maths({ children }: { children: string }) {
  const bits: ReactNode[] = children.split(/(\d+\/\d+|\^(?:\d+|\?))/).map((t, i) => {
    const f = /^(\d+)\/(\d+)$/.exec(t);
    if (f) return <span key={i} className={s.frac} role="img" aria-label={`${f[1]} over ${f[2]}`}><span>{f[1]}</span><span>{f[2]}</span></span>;
    return t.startsWith("^") ? <sup key={i} className={s.sup}>{t.slice(1)}</sup> : t;
  });
  return <>{bits}</>;
}
