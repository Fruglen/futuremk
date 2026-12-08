"use client";

import { useEffect, useRef } from "react";

/** SIGNATURE EFFECT: Halftone Hover.
    A photograph redrawn as a field of dots sized by its tones. The cursor (or
    a finger) pushes the dots aside and they spring back into the picture. */
export default function Halftone({ src, alt }: { src: string; alt: string }) {
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = c.getContext("2d")!;
    const img = new Image();
    img.src = src;
    let raf = 0;
    let dots: { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; col: string }[] = [];
    let settled = false;
    let mx = -9999,
      my = -9999;
    let w = 0,
      h = 0;
    const dpr = Math.min(window.devicePixelRatio, 2);

    const build = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const step = w < 700 ? 9 : 11;
      const cols = Math.ceil(w / step),
        rows = Math.ceil(h / step);
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      // cover-fit the photo into the grid
      const ir = img.naturalWidth / img.naturalHeight,
        cr = cols / rows;
      let sw = img.naturalWidth,
        sh = img.naturalHeight,
        sx = 0,
        sy = 0;
      if (ir > cr) {
        sw = sh * cr;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = sw / cr;
        sy = (img.naturalHeight - sh) * 0.3;
      }
      o.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const px = o.getImageData(0, 0, cols, rows).data;
      dots = [];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
          const r = (step / 2) * Math.pow(lum, 0.9) * 1.05;
          if (r < 0.5) continue;
          const hx = x * step + step / 2,
            hy = y * step + step / 2;
          dots.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, r, col: `rgb(${Math.min(255, px[i] * 1.1)},${Math.min(255, px[i + 1] * 1.08)},${px[i + 2]})` });
        }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        ctx.fillStyle = d.col;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 6.283);
        ctx.fill();
      }
    };

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const R = w < 700 ? 90 : 150;
      let energy = 0;
      for (const d of dots) {
        const dx = d.x - mx,
          dy = d.y - my;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < R * R) {
          const dist = Math.sqrt(dist2) || 1;
          const f = (1 - dist / R) * 2.4;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.hx - d.x) * 0.06;
        d.vy += (d.hy - d.y) * 0.06;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
        energy += Math.abs(d.vx) + Math.abs(d.vy);
      }
      // sleep when the field has settled and nobody is touching it
      if (energy < dots.length * 0.004 && mx < -9000) {
        if (!settled) draw();
        settled = true;
        return;
      }
      settled = false;
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    let leaveT = 0;
    const onLeave = (e: PointerEvent) => {
      window.clearTimeout(leaveT);
      // a finger lifts right away, so let the ripple linger on phones
      if (e.pointerType === "touch") leaveT = window.setTimeout(() => (mx = my = -9999), 1400);
      else mx = my = -9999;
    };

    img.onload = () => {
      build();
      if (reduce) {
        draw();
        return;
      }
      // the dots arrive from a scatter on first paint
      for (const d of dots) {
        d.x = d.hx + (Math.random() - 0.5) * w * 0.4;
        d.y = d.hy + (Math.random() - 0.5) * h * 0.4;
      }
      raf = requestAnimationFrame(loop);
    };
    const parent = c.parentElement!;
    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerdown", onMove);
    parent.addEventListener("pointerleave", onLeave);
    const ro = new ResizeObserver(() => img.complete && img.naturalWidth && build());
    ro.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerdown", onMove);
      parent.removeEventListener("pointerleave", onLeave);
      window.clearTimeout(leaveT);
    };
  }, [src]);

  return <canvas ref={cv} className="ht" role="img" aria-label={alt} />;
}
