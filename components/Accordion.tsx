"use client";

import Link from "next/link";
import { useState } from "react";
import Photo from "./Photo";

export type Strip = { name: string; photo: string; alt: string; href: string; note: string };

/** IMAGE ACCORDION: hover or focus one strip and it stretches open while the
    others squeeze to make room. On phones it becomes a stacked list. */
export default function Accordion({ strips, height = "min(78vh, 760px)" }: { strips: Strip[]; height?: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="acc" style={{ ["--acc-h" as string]: height }} onMouseLeave={() => undefined}>
      {strips.map((s, i) => (
        <Link
          key={s.href + s.name}
          href={s.href}
          className={`acc-item${active === i ? " on" : ""}`}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
        >
          <Photo name={s.photo} alt={s.alt} sizes="(max-width: 900px) 100vw, 60vw" className="acc-img" />
          <span className="acc-shade" aria-hidden="true" />
          <span className="acc-name">{s.name}</span>
          <span className="acc-note">{s.note}</span>
        </Link>
      ))}
    </div>
  );
}
