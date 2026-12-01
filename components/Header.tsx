import Link from "next/link";
import { cta } from "@/content/landing";
import { Logo } from "./Logo";
import s from "./Chrome.module.css";

export function Header() {
  return (
    <header className={s.header}>
      <div className={s.bar}>
        <Logo />
        <nav className={s.nav} aria-label="Main">
          <Link href="/#help">How marks come back</Link><Link href="/#play">Try a class</Link><Link href="/#teacher">Teacher</Link><Link href="/#free-class">Free class</Link>
          <Link href={cta.href} className={s.small}>{cta.short}</Link>
        </nav>
      </div>
    </header>
  );
}
