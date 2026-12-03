"use client";

import { useEffect, useState } from "react";
import { Jump } from "@/components/Jump";
import { cta } from "@/content/landing";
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
  return (
    <div className={s.sticky} data-hidden={hidden || undefined} inert={hidden}>
      <div className={s.two}>
        <Jump className="btn" href={cta.href}>{cta.label}</Jump>
      </div>
    </div>
  );
}
