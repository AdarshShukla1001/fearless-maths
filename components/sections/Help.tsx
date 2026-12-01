"use client";

import { useEffect, useRef, useState } from "react";
import { Scene } from "@/components/three/Scene";
import { help } from "@/content/landing";
import { Band } from "./Band";
import s from "./Help.module.css";

function Bridge() {
  const [out, setOut] = useState(0);
  const w = help.why;
  return (
    <div className={s.why}>
      <h3>{w.title}</h3>
      <p>{w.body}</p>
      <div className={s.panel}><Scene name="bridge" state={out} className={s.bridge} alt={out ? "Fractions is pulled out. Ratio, percent, profit and loss, algebra and trigonometry have sunk into the water, and Gappu is stuck on the left bank." : "A bridge of maths topics from fractions in Class 5 to trigonometry in Class 10. Gappu has crossed to the star."} /></div>
      <div className={s.ctl}>
        <button type="button" className="btn-plain" onClick={() => setOut(out ? 0 : 1)}>{out ? w.put : w.pull}</button>
        <p aria-live="polite">{out ? w.broken : w.whole}</p>
      </div>
      <p className={s.src}>{w.note} <a href={w.source.href} rel="noopener">{w.source.label}</a></p>
    </div>
  );
}

export function Help() {
  const [i, setI] = useState(0);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  // Gappu takes the walk once when the section comes into view, unless the parent is already steering.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !box.current) return;
    let timer: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = setInterval(() => { if (touched.current) return clearInterval(timer); setI((n) => { if (n >= 4) { clearInterval(timer); return n; } return n + 1; }); }, 2600);
    }, { threshold: 0.5 });
    io.observe(box.current);
    return () => { io.disconnect(); clearInterval(timer); };
  }, []);
  const x = help.steps[i];
  return (
    <Band id="help" tone="white" title={help.title}>
      <Bridge />
      <div className={s.path}>
      <h3 className={s.head}>{help.path}</h3>
      <div ref={box} className={s.panel}><Scene name="path" state={i} className={s.scene} alt={`Gappu hopping along five blocks: find, fill, play, win, catch up. Gappu is on ${x.tag}.`} /></div>
      <div className={s.row}>
        <div className={s.nav} role="group" aria-label="Steps">
          {help.steps.map((p, j) => <button key={p.tag} type="button" aria-pressed={i === j} onClick={() => { touched.current = true; setI(j); }}><span>{j + 1}. </span>{p.tag}</button>)}
        </div>
        <div className={s.text}><p className={s.when}>{x.when}</p><h3>{x.title}</h3><p>{x.body}</p><p className={s.sees}>{x.sees}</p></div>
      </div>
      <p className={s.targets}>{help.targets}</p>
      </div>
    </Band>
  );
}
