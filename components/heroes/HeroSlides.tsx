"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import BeforeAfter from "@/components/heroes/BeforeAfter";
import { imgSrc } from "@/components/Photo";

export type HeroSlide = { photo: string; alt: string; label: string; href: string };

const DELAY = 5200;

/** Home hero: the before/after headshot stays first, then the frame
    cross-fades through a few of Glen's best photos, one per service.
    Autoplay pauses on hover, focus or touch and stops for good once the
    visitor drags the compare slider or picks a slide. No autoplay for
    reduced motion. */
export default function HeroSlides({
  before,
  after,
  baAlt,
  w,
  h,
  slides,
}: {
  before: string;
  after: string;
  baAlt: string;
  w: number;
  h: number;
  slides: HeroSlide[];
}) {
  const total = slides.length + 1;
  const [i, setI] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const go = useCallback((n: number) => setI(((n % total) + total) % total), [total]);
  const pick = (n: number) => {
    setStopped(true);
    go(n);
  };

  // load the extra photos only after the page has settled
  useEffect(() => {
    const t = window.setTimeout(() => setLoaded(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStopped(true);
  }, []);

  useEffect(() => {
    if (stopped || paused || !loaded) return;
    // give the intro sweep of the compare slider time to finish
    const t = window.setTimeout(() => go(i + 1), i === 0 ? DELAY + 2600 : DELAY);
    return () => window.clearTimeout(t);
  }, [i, stopped, paused, loaded, go]);

  // pause while the hero is off screen or the tab is hidden
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let visible = true;
    const sync = () => setPaused(!visible || document.hidden);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // swipe between slides on the photo slides (not on the compare slider)
  const sx = useRef<number | null>(null);

  return (
    <div
      ref={root}
      className="hs"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos from Future MK"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hs-frame" style={{ aspectRatio: `${w} / ${h}` }}>
        <div
          className={`hs-slide${i === 0 ? " is-on" : ""}`}
          aria-hidden={i !== 0}
          onPointerDown={() => setStopped(true)}
        >
          <BeforeAfter before={before} after={after} alt={baAlt} w={w} h={h} />
        </div>
        {slides.map((s, n) => (
          <div
            key={s.photo}
            className={`hs-slide hs-photo${i === n + 1 ? " is-on" : ""}`}
            aria-hidden={i !== n + 1}
            onPointerDown={(e) => (sx.current = e.clientX)}
            onPointerUp={(e) => {
              if (sx.current === null) return;
              const dx = e.clientX - sx.current;
              sx.current = null;
              if (Math.abs(dx) > 40) pick(dx < 0 ? i + 1 : i - 1);
            }}
          >
            {(loaded || i === n + 1) && (
              <Image src={imgSrc(s.photo)} alt={s.alt} fill sizes="(max-width: 900px) 92vw, 40vw" quality={78} className="hs-img" />
            )}
            <Link href={s.href} className="hs-tag" tabIndex={i === n + 1 ? 0 : -1}>
              {s.label}
            </Link>
          </div>
        ))}
      </div>
      <div className="hs-bar">
        <p className="hero-hint" aria-live="polite">
          {i === 0 ? (
            <>
              <span className="dot" aria-hidden="true" /> Drag to compare the edited frame with the retouched one
            </>
          ) : (
            <>
              {slides[i - 1].label} · {i + 1} of {total}
            </>
          )}
        </p>
        <div className="hs-ctl">
          <button type="button" className="hs-arrow" aria-label="Previous photo" onClick={() => pick(i - 1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </button>
          <div className="hs-dots">
            {Array.from({ length: total }, (_, n) => (
              <button
                key={n}
                type="button"
                className={`hs-dot${n === i ? " is-on" : ""}`}
                aria-label={n === 0 ? "Show the before and after headshot" : `Show ${slides[n - 1].label.toLowerCase()} photo`}
                aria-current={n === i}
                onClick={() => pick(n)}
              />
            ))}
          </div>
          <button type="button" className="hs-arrow" aria-label="Next photo" onClick={() => pick(i + 1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
