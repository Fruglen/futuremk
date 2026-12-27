"use client";

import { useEffect, useRef } from "react";
import Photo from "../Photo";

/** SIGNATURE EFFECT: Spiral Gallery.
    Instead of a grid, event photographs orbit the headline on a 3D helix.
    The spiral turns slowly on its own, the cursor tilts it, and scrolling
    winds it faster as the visitor moves down the page. */
export default function SpiralGallery({ items }: { items: { name: string; alt: string }[] }) {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".sp-card"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = cards.length;
    let rot = 0,
      tiltX = 0,
      tiltY = 0,
      tx = 0,
      ty = 0,
      lastY = window.scrollY,
      spin = 0;
    const place = () => {
      const w = window.innerWidth;
      const radius = w < 700 ? w * 0.66 : Math.min(w * 0.5, 820);
      const rise = w < 700 ? 30 : 40; // px of vertical climb per card
      cards.forEach((c, i) => {
        const a = (i / n) * Math.PI * 2 * 1.5; // 1.5 turns
        const ang = a + rot;
        const x = Math.sin(ang) * radius;
        const z = Math.cos(ang) * radius;
        const y = (i - n / 2) * rise;
        const depth = (z + radius) / (2 * radius); // 0 back .. 1 front
        c.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${(ang * 180) / Math.PI}deg)`;
        c.style.opacity = String(0.25 + depth * 0.75);
        c.style.zIndex = String(Math.round(depth * 100));
      });
      el.style.transform = `rotateX(${-8 + tiltY * 6}deg) rotateZ(${tiltX * 3}deg)`;
    };
    place();
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      const y = window.scrollY;
      spin += (y - lastY) * 0.0018;
      lastY = y;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      spin *= 0.92;
      rot += 0.0022 + spin;
      tiltX += (tx - tiltX) * 0.05;
      tiltY += (ty - tiltY) * 0.05;
      place();
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div className="sp-stage" aria-hidden="true">
      <div className="sp-ring" ref={ring}>
        {items.map((it) => (
          <div className="sp-card" key={it.name}>
            <Photo name={it.name} alt={it.alt} sizes="(max-width: 700px) 40vw, 18vw" />
          </div>
        ))}
      </div>
    </div>
  );
}
