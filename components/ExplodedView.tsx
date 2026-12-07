"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Photo from "./Photo";

gsap.registerPlugin(ScrollTrigger);

export type Part = { title: string; text: string; x: number; y: number };

/** EXPLODED VIEW: scrolling pulls the headshot-day package apart into its
    labeled pieces, holds, then brings it back together. Pinned on desktop;
    on phones the pieces simply sit as a list under the photo. */
export default function ExplodedView({ photo, alt, title, parts }: { photo: string; alt: string; title: string; parts: Part[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const pieces = gsap.utils.toArray<HTMLElement>(".xv-part", el);
      const core = el.querySelector(".xv-core");
      gsap.set(pieces, { x: 0, y: 0, opacity: 0, scale: 0.6 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "+=180%", scrub: 0.8, pin: true, anticipatePin: 1 },
      });
      tl.to(core, { scale: 0.82, rotate: -2, duration: 1 }, 0);
      pieces.forEach((p, i) => {
        tl.to(p, { x: `${parts[i].x}vw`, y: `${parts[i].y}vh`, opacity: 1, scale: 1, ease: "power3.out", duration: 1 }, 0.08 * i);
      });
      tl.to({}, { duration: 0.8 });
      tl.to(pieces, { x: 0, y: 0, opacity: 0, scale: 0.6, ease: "power3.in", duration: 0.8, stagger: 0.04 });
      tl.to(core, { scale: 1, rotate: 0, duration: 0.8 }, "<");
      return () => tl.scrollTrigger?.kill();
    });
    return () => mm.revert();
  }, [parts]);

  return (
    <div className="xv" ref={root}>
      <div className="xv-stage">
        <div className="xv-core">
          <div className="ph r-45">
            <Photo name={photo} alt={alt} sizes="(max-width: 900px) 90vw, 30vw" />
          </div>
          <p className="xv-title">{title}</p>
        </div>
        <ul className="xv-parts">
          {parts.map((p) => (
            <li className="xv-part" key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
