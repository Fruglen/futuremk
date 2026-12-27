"use client";

import { useEffect, useRef } from "react";
import Photo from "../Photo";

export type Layer = { name: string; alt: string; x: number; y: number; w: number; z: number };

/** SIGNATURE EFFECT: 3D Parallax.
    Portraits hang at different depths in one space. The cursor (or the phone's
    tilt-free scroll on touch) moves the camera through them, so near frames
    slide fast and far frames barely move; scrolling pulls the layers apart. */
export default function DepthParallax({ layers }: { layers: Layer[] }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".dp-layer"));
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0,
      t0 = performance.now();
    const touch = window.matchMedia("(hover: none)").matches;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      if (touch) {
        const t = (now - t0) / 1000;
        tx = Math.sin(t * 0.4) * 0.6;
        ty = Math.cos(t * 0.33) * 0.4;
      }
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      const sc = Math.min(1, window.scrollY / Math.max(1, el.offsetHeight));
      items.forEach((it, i) => {
        const z = Number(it.dataset.z);
        const k = z / 400;
        it.style.transform = `translate3d(${-cx * 60 * k}px, ${-cy * 40 * k - sc * z * 0.6}px, ${z + sc * z * 1.2}px)`;
        if (i === 0) el.style.transform = `rotateY(${cx * 6}deg) rotateX(${-cy * 4}deg)`;
      });
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="dp-wrap" aria-hidden="true">
      <div className="dp-stage" ref={stage}>
        {layers.map((l) => (
          <div
            key={l.name}
            className="dp-layer"
            data-z={l.z}
            style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, ['--w' as string]: `${l.w}%`, ['--x' as string]: `${l.x}%`, transform: `translate3d(0,0,${l.z}px)`, filter: `brightness(${Math.max(0.55, Math.min(1, 0.85 + l.z / 1200))})` }}
          >
            <Photo name={l.name} alt={l.alt} sizes={`${Math.round(l.w * 1.3)}vw`} />
          </div>
        ))}
      </div>
    </div>
  );
}
