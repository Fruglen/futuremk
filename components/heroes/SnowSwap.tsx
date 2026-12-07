"use client";

import { useEffect, useRef, useState } from "react";
import Photo from "../Photo";

/** SIGNATURE EFFECT: Season Swap (touch-native).
    Every tap or click swaps the scene to another real Christmas family shoot
    and throws a burst of snow; snow falls continuously and drifts with the
    cursor like wind. Works fully with a thumb. */
export default function SnowSwap({ scenes }: { scenes: { name: string; alt: string }[] }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [i, setI] = useState(0);
  const burst = useRef<(x: number, y: number) => void>(() => {});

  useEffect(() => {
    const c = cv.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d")!;
    let w = 0,
      h = 0,
      raf = 0,
      wind = 0,
      tWind = 0;
    const dpr = Math.min(window.devicePixelRatio, 2);
    type F = { x: number; y: number; r: number; vy: number; vx: number; a: number; ph: number };
    let flakes: F[] = [];
    const make = (x?: number, y?: number, fast = false): F => ({
      x: x ?? Math.random() * w,
      y: y ?? Math.random() * h,
      r: 0.8 + Math.random() * 2.6,
      vy: fast ? -2 - Math.random() * 4 : 0.4 + Math.random() * 1.1,
      vx: fast ? (Math.random() - 0.5) * 9 : 0,
      a: 0.5 + Math.random() * 0.5,
      ph: Math.random() * 6.28,
    });
    const fit = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round((w * h) / 5200);
      flakes = Array.from({ length: target }, () => make());
    };
    fit();
    window.addEventListener("resize", fit);
    const onMove = (e: PointerEvent) => {
      tWind = (e.clientX / window.innerWidth - 0.5) * 3;
    };
    window.addEventListener("pointermove", onMove);
    burst.current = (x, y) => {
      for (let k = 0; k < 90; k++) flakes.push(make(x, y, true));
    };
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      wind += (tWind - wind) * 0.03;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      const t = now / 1000;
      for (let k = flakes.length - 1; k >= 0; k--) {
        const f = flakes[k];
        f.vy += f.vy < 0.5 ? 0.12 : 0;
        f.vx *= 0.96;
        f.x += f.vx + wind * f.r * 0.5 + Math.sin(t + f.ph) * 0.35;
        f.y += f.vy * (0.6 + f.r * 0.25);
        if (f.y > h + 6 || f.x < -20 || f.x > w + 20) {
          if (flakes.length > (w * h) / 5200) {
            flakes.splice(k, 1);
            continue;
          }
          f.y = -6;
          f.x = Math.random() * w;
        }
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", fit);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const swap = (e: React.PointerEvent | React.KeyboardEvent) => {
    let x = window.innerWidth / 2,
      y = window.innerHeight / 2;
    if ("clientX" in e) {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
    }
    burst.current(x, y);
    setI((v) => (v + 1) % scenes.length);
  };

  return (
    <div className="ss" onPointerDown={(e) => {
      if ((e.target as HTMLElement).closest("a,button")) return;
      swap(e);
    }}>
      {scenes.map((s, k) => (
        <div key={s.name} className={`ss-scene${k === i ? " on" : ""}`} aria-hidden={k !== i}>
          <Photo name={s.name} alt={s.alt} sizes="100vw" priority={k === 0} />
        </div>
      ))}
      <canvas ref={cv} className="ss-snow" aria-hidden="true" />
      <button type="button" className="ss-next" onClick={(e) => { e.stopPropagation(); burst.current(window.innerWidth * 0.8, window.innerHeight * 0.3); setI((v) => (v + 1) % scenes.length); }}>
        Next family <span aria-hidden="true">{i + 1}/{scenes.length}</span>
      </button>
    </div>
  );
}
