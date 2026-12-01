"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * A link to a section, such as "/#book". If the section is on this page, scroll straight to it.
 * Left to the router, the first tap does nothing when the address has a query, as links from Facebook and Instagram do.
 */
export function Jump({ href, onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const id = href.split("#")[1], el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    history.pushState(null, "", `${location.pathname}${location.search}#${id}`);
    el.scrollIntoView();
    // Keyboard and screen reader users carry on from the section they jumped to.
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  };
  return <Link {...rest} href={href} onClick={go} />;
}
