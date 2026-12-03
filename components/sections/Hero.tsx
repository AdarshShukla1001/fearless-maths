"use client";

import { useState } from "react";
import { Jump } from "@/components/Jump";
import { TestPaper } from "@/components/paper/TestPaper";
import { check, hero } from "@/content/landing";
import s from "./Hero.module.css";

export function Hero() {
  const [grade, setGrade] = useState("7");
  // The paper and the booking now go through one form, with an optional photo of the paper.
  const link = { href: "#book", label: check.label, outside: false };
  return (
    <section className={s.hero}>
      <div className={s.inner}>
        <div className={s.text}>
          <h1><span>{hero.title[0]}</span> <span>{hero.title[1]}</span></h1>
          <p className={s.lead}>{hero.body}</p>
        </div>
        <div className={s.paper}><TestPaper grade={grade} onGrade={setGrade} link={link} /></div>
        <div className={s.act} data-cta>
          <div className={s.buttons}>
            <Jump className="btn" href={link.href}>{link.label}</Jump>
          </div>
          <p className={s.soft}>{check.note}</p>
          <p className={s.strip}>{hero.strip}</p>
        </div>
      </div>
    </section>
  );
}
