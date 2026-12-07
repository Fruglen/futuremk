"use client";

import { useEffect, useRef } from "react";

/** SIGNATURE EFFECT: Background Text + 3D Bend.
    One oversized word stands behind the hero as scenery; the cursor and the
    scroll bend it through 3D like a sheet of paper flexing. */
export default function BendWord({ word }: { word: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("span"));
    let tx = 0,
      cx = 0,
      raf = 0;
    const onMove = (e: PointerEvent) => (tx = (e.clientX / window.innerWidth - 0.5) * 2);
    window.addEventListener("pointermove", onMove);
    const n = letters.length;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      cx += (tx - cx) * 0.05;
      const sc = Math.min(1, window.scrollY / 500);
      const t = now / 1000;
      letters.forEach((l, i) => {
        const u = i / Math.max(1, n - 1) - 0.5; // -0.5 .. 0.5
        const bend = Math.sin(u * Math.PI + t * 0.6) * (18 + sc * 40);
        const rotY = u * (40 + cx * 30);
        l.style.transform = `translateZ(${-Math.abs(u) * 260 + bend}px) rotateY(${rotY}deg) rotateX(${sc * 35 + Math.sin(t * 0.8 + i) * 4}deg)`;
      });
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return (
    <div className="bend" aria-hidden="true">
      <div className="bend-word" ref={ref}>
        {word.split("").map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
    </div>
  );
}
