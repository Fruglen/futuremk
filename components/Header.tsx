"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, STUDIO } from "@/lib/site";
import Arrow from "./Arrow";

export default function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const hero = document.querySelector(".hero") as HTMLElement | null;
      setSolid(!hero || y > hero.offsetHeight - 80);
      setHidden(y > 200 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const cls = ["site-header", solid && !open ? "is-solid" : "", hidden && !open ? "is-hidden" : ""].join(" ");

  return (
    <>
      <header className={cls}>
        <div className="wrap bar">
          <Link href="/" className="wordmark" aria-label="Future MK Photos, home">
            Future MK <small>Photos</small>
          </Link>
          <nav className="site-nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="nav-link" aria-current={pathname === n.href ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
            <Link href="/book" className="btn">
              Book a date <Arrow />
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Close" : "Menu"} <span className="bars" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </header>
      <div className="mobile-menu" id="mobile-menu" aria-hidden={!open}>
        <nav aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...NAV, { href: "/book", label: "Book a date" }].map((n) => (
            <Link key={n.href} href={n.href} className="m-link" tabIndex={open ? 0 : -1}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="m-foot">
          <a href={`mailto:${STUDIO.email}`} tabIndex={open ? 0 : -1}>{STUDIO.email}</a>
          <a href={STUDIO.phoneHref} tabIndex={open ? 0 : -1}>{STUDIO.phone}</a>
          <span>{STUDIO.city}, serving {STUDIO.area}</span>
        </div>
      </div>
    </>
  );
}
