"use client";

import { useEffect, useRef, useState } from "react";
import { Jump } from "@/components/Jump";
import { cta } from "@/content/landing";
import { Logo } from "./Logo";
import s from "./Chrome.module.css";

const links = [["/#help", "How marks come back"], ["/#play", "Maths game"], ["/#teacher", "Teacher"], ["/#progress", "Progress and safety"], ["/#questions", "Questions"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLElement>(null), btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); };
  }, [open]);
  return (
    <header ref={box} className={s.header}>
      <div className={s.bar}>
        <Logo />
        <nav className={s.nav} aria-label="Main">
          {links.slice(0, 3).map(([href, label]) => <Jump key={href} href={href}>{label}</Jump>)}
          <Jump href={cta.href} className={s.small}>{cta.short}</Jump>
        </nav>
        <button ref={btn} type="button" className={s.menuBtn} aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={open ? "M5 5 L19 19 M19 5 L5 19" : "M3 6 H21 M3 12 H21 M3 18 H21"} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="phone-menu" className={s.menu} aria-label="Phone menu" hidden={!open}>
        {links.map(([href, label]) => <Jump key={href} href={href} onClick={() => setOpen(false)}>{label}</Jump>)}
        <Jump href={cta.href} onClick={() => setOpen(false)}>{cta.label}</Jump>
      </nav>
    </header>
  );
}
