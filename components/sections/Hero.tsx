"use client";

import Link from "next/link";
import { useState } from "react";
import { Scene } from "@/components/three/Scene";
import { check, cta, hero } from "@/content/landing";
import s from "./Hero.module.css";

export function Hero() {
  const [filled, setFilled] = useState(false);
  return (
    <section className={s.hero}>
      <div className={s.inner}>
        <div className={s.text}>
          <h1><span>{hero.title[0]}</span> <span>{hero.title[1]}</span></h1>
          <p className={s.lead}>{hero.body}</p>
          <div className={s.act} data-cta>
            <Link className="btn" href={check.href}>{check.label}</Link>
            <Link className={s.second} href={cta.href}>{cta.label}</Link>
          </div>
          <p className={s.strip}>{hero.strip}</p>
        </div>
        <div className={s.show}>
          <Scene name="hero" state={filled ? 1 : 0} priority className={s.scene} onDrop={() => setFilled(true)}
            alt={filled ? "The tower of maths blocks stands straight. Gappu, now small and green, is jumping for joy beside it." : "A leaning tower of maths blocks. A grumpy red furry monster called Gappu sits in the gap, and a Fractions block lies beside the tower."} />
          <div className={s.bar}>
            <p aria-live="polite">{filled ? hero.done : hero.hint}</p>
            <button type="button" onClick={() => setFilled(!filled)}>{filled ? hero.again : hero.fill}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
