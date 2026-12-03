import Link from "next/link";
import { site } from "@/config/site";

/** 1 + 2 + 3 counting cubes make a staircase. The marigold cube is the missing idea, found; the plus waits at the top.
 *  Same drawing as brand/logo-mark.svg and app/icon.svg. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" style={{ flex: "none" }}>
      <rect width="512" height="512" rx="116" fill="#2454C0" />
      <g transform="translate(-14 -6)" fill="#FFFFFF">
        <rect x="132" y="351" width="76" height="76" rx="16" /><rect x="218" y="351" width="76" height="76" rx="16" /><rect x="304" y="351" width="76" height="76" rx="16" />
        <rect x="218" y="265" width="76" height="76" rx="16" fill="#FFC83D" /><rect x="304" y="265" width="76" height="76" rx="16" /><rect x="304" y="179" width="76" height="76" rx="16" />
        <rect x="304" y="109" width="76" height="28" rx="14" fill="#FFC83D" /><rect x="328" y="85" width="28" height="76" rx="14" fill="#FFC83D" />
      </g>
    </svg>
  );
}

/** On the dark footer the second word turns marigold, so it stays readable on ink. */
export function Logo({ dark = false }: { dark?: boolean }) {
  const [first, ...rest] = site.name.split(" ");
  return (
    <Link href="/" aria-label={site.name} style={{ display: "inline-flex", alignItems: "center", minHeight: 44, gap: ".55rem", font: "800 clamp(1.15rem, 5.6vw, 1.4rem)/1 var(--display)", letterSpacing: "-0.02em", whiteSpace: "nowrap", color: dark ? "#fff" : "var(--ink)", textDecoration: "none" }}>
      <LogoMark />
      <span style={{ paddingTop: ".12em" }}>{first} <span style={{ color: dark ? "var(--sun)" : "var(--blue)" }}>{rest.join(" ")}</span></span>
    </Link>
  );
}
