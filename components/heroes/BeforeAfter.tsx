"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/** SIGNATURE EFFECT: Before/After Hero.
    A draggable divider between the edited frame and the retouched frame of the
    same headshot. It sweeps once on load, then follows the visitor's drag
    (mouse, touch or arrow keys). The frame tilts toward the cursor in 3D. */
export default function BeforeAfter({
  before,
  after,
  alt,
  w,
  h,
}: {
  before: string;
  after: string;
  alt: string;
  w: number;
  h: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const dragging = useRef(false);

  const setFromX = useCallback((clientX: number) => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }, []);

  // intro sweep: 50 -> 88 -> 14 -> 50
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now() + 900;
    const keys = [50, 90, 12, 50];
    const seg = 1100;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now: number) => {
      if (touched) return;
      const t = now - start;
      if (t < 0) {
        raf = requestAnimationFrame(step);
        return;
      }
      const i = Math.floor(t / seg);
      if (i >= keys.length - 1) {
        setPos(50);
        return;
      }
      const k = ease((t % seg) / seg);
      setPos(keys[i] + (keys[i + 1] - keys[i]) * k);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [touched]);

  // 3D tilt toward cursor
  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.transform = `perspective(1400px) rotateY(${cx * 5}deg) rotateX(${-cy * 4}deg)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="ba"
      style={{ ["--pos" as string]: `${pos}%`, aspectRatio: `${w} / ${h}` }}
      onPointerDown={(e) => {
        dragging.current = true;
        setTouched(true);
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setFromX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) setFromX(e.clientX);
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={after} alt={`${alt}, retouched`} fill sizes="(max-width: 900px) 92vw, 40vw" priority className="ba-img" />
      <div className="ba-before" aria-hidden="true">
        <Image src={before} alt="" fill sizes="(max-width: 900px) 92vw, 40vw" priority className="ba-img" />
      </div>
      <span className="ba-tag ba-tag-l" aria-hidden="true">Edited</span>
      <span className="ba-tag ba-tag-r" aria-hidden="true">Retouched</span>
      <div className="ba-handle" aria-hidden="true">
        <span className="ba-knob">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <path d="M9 6 3 12l6 6M15 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </span>
      </div>
      <input
        className="ba-range"
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        aria-label="Compare the edited and the retouched headshot"
        onChange={(e) => {
          setTouched(true);
          setPos(Number(e.target.value));
        }}
      />
    </div>
  );
}
