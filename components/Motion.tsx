"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
export function getLenis() {
  return lenis;
}

/** Smooth scroll + staggered entrances for [data-reveal] and .line headlines. */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1, anchors: { offset: -90 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (target) {
      // land on the anchor (e.g. /book?service=headshots#booking) after layout settles
      setTimeout(() => {
        const top = target.getBoundingClientRect().top + window.scrollY - 90;
        if (lenis) lenis.scrollTo(top, { immediate: true });
        else window.scrollTo(0, top);
      }, 60);
    } else {
      lenis?.scrollTo(0, { immediate: true });
    }
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], .line, [data-lines]"));
    // stagger siblings inside each reveal group
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
      group.querySelectorAll<HTMLElement>(":scope > [data-reveal]").forEach((el, i) => el.style.setProperty("--i", String(i)));
    });
    document.querySelectorAll<HTMLElement>("[data-lines]").forEach((h) => {
      h.querySelectorAll<HTMLElement>(".line").forEach((l, i) => l.style.setProperty("--i", String(i)));
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    // safety: anything still hidden after 4s gets shown (never leave content invisible)
    const t = window.setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add("is-in");
      });
    }, 4000);
    // scroll-linked drift on photographs (one moving picture per section)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const drifts: gsap.core.Tween[] = [];
    if (!reduce) {
      document.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
        const amt = Number(el.dataset.drift || 10);
        drifts.push(
          gsap.fromTo(el, { yPercent: amt }, { yPercent: -amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } })
        );
      });
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
    const late = window.setTimeout(() => ScrollTrigger.refresh(), 1200);
    return () => {
      drifts.forEach((d) => {
        d.scrollTrigger?.kill();
        d.kill();
      });
      window.clearTimeout(late);
      io.disconnect();
      window.clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
