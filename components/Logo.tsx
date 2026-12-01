import Link from "next/link";
import { site } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, gap: ".55rem", font: "700 clamp(1.12rem, 5.6vw, 1.35rem)/1 var(--display)", whiteSpace: "nowrap", color: "inherit", textDecoration: "none" }}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="2" y="2" width="13" height="13" rx="3" fill="#FFC83D" /><rect x="17" y="2" width="13" height="13" rx="3" fill="#7C8DB3" />
        <rect x="2" y="17" width="13" height="13" rx="3" fill="#2454C0" /><rect x="17" y="17" width="13" height="13" rx="3" fill="#17663F" />
      </svg>
      {site.name}
    </Link>
  );
}
