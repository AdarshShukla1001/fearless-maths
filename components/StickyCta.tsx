"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/config/site";
import { check, cta } from "@/content/landing";
import { paperMessage } from "@/lib/booking";
import s from "./Chrome.module.css";

/** Phone only. Hidden while another main button is on screen. */
export function StickyCta() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const on = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      for (const e of es) { if (e.isIntersecting) on.add(e.target); else on.delete(e.target); }
      setHidden(on.size > 0);
    });
    document.querySelectorAll("[data-cta], #game, #book, #footer").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const wa = whatsappLink(paperMessage());
  return (
    <div className={s.sticky} data-hidden={hidden || undefined} inert={hidden}>
      <div className={s.two}>
        {wa && <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">{check.short}</a>}
        <a className="btn-plain" href="#book">{cta.short}</a>
      </div>
    </div>
  );
}
