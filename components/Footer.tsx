import Link from "next/link";
import { site } from "@/config/site";
import { cta } from "@/content/landing";
import { Jump } from "./Jump";
import { Logo } from "./Logo";
import s from "./Chrome.module.css";

export function Footer() {
  return (
    <footer className={s.footer} id="footer">
      <div className={s.foot}>
        <div><Logo dark /><p>{site.promise}</p>{site.bookingTo && <p><Jump href={cta.href}>{cta.label}</Jump></p>}</div>
        <p className={s.help}>We teach maths and do not diagnose. If a child talks about harming themselves, please act today: Tele MANAS <strong>14416</strong> or Childline <strong>1098</strong>. Both are free across India.</p>
        <nav aria-label="Footer"><Jump href="/#game">Maths game</Jump><Link href="/privacy">Privacy</Link></nav>
      </div>
    </footer>
  );
}
