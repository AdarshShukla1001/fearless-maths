import Link from "next/link";
import { site, whatsappDisplay, whatsappLink } from "@/config/site";
import { Jump } from "./Jump";
import { Logo } from "./Logo";
import s from "./Chrome.module.css";

export function Footer() {
  const wa = whatsappLink("Hello, I have a question about maths classes.");
  return (
    <footer className={s.footer} id="footer">
      <div className={s.foot}>
        <div><Logo /><p>{site.promise}</p>{wa && <p><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp {whatsappDisplay}</a></p>}</div>
        <p className={s.help}>We teach maths and do not diagnose. If a child talks about harming themselves, please act today: Tele MANAS <strong>14416</strong> or Childline <strong>1098</strong>. Both are free across India.</p>
        <nav aria-label="Footer"><Jump href="/#game">Maths game</Jump><Link href="/privacy">Privacy</Link></nav>
      </div>
    </footer>
  );
}
