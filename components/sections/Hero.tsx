"use client";

import { useState } from "react";
import { Jump } from "@/components/Jump";
import { whatsappLink } from "@/config/site";
import { TestPaper } from "@/components/paper/TestPaper";
import { check, cta, hero } from "@/content/landing";
import { paperMessage } from "@/lib/booking";
import s from "./Hero.module.css";

export function Hero() {
  const [grade, setGrade] = useState("7");
  const [chose, setChose] = useState(false);
  const wa = whatsappLink(paperMessage(chose ? grade : undefined));
  const link = wa ? { href: wa, label: check.label, outside: true } : { href: "#book", label: cta.label, outside: false };
  return (
    <section className={s.hero}>
      <div className={s.inner}>
        <div className={s.text}>
          <h1><span>{hero.title[0]}</span> <span>{hero.title[1]}</span></h1>
          <p className={s.lead}>{hero.body}</p>
        </div>
        <div className={s.paper}><TestPaper grade={grade} onGrade={(g) => { setGrade(g); setChose(true); }} link={link} /></div>
        <div className={s.act} data-cta>
          <div className={s.buttons}>
            <a className="btn" href={link.href} {...(link.outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{link.label}</a>
            {link.outside && <Jump className={s.second} href={cta.href}>{cta.label}</Jump>}
          </div>
          {link.outside && <p className={s.soft}>{check.note}</p>}
          <p className={s.strip}>{hero.strip}</p>
        </div>
      </div>
    </section>
  );
}
