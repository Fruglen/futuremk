"use client";

import Link from "next/link";
import { useState } from "react";
import { HEADSHOT_SESSION_FEE, HEADSHOT_TIERS, headshotRate } from "@/lib/site";
import Arrow from "./Arrow";

const money = (n: number) => "$" + n.toLocaleString("en-US");

/** The live thing: set your team size, read the real published total. */
export default function TeamCalc({ tone = "paper" }: { tone?: "paper" | "night" }) {
  const [people, setPeople] = useState(10);
  const rate = headshotRate(people);
  const total = rate === null ? null : HEADSHOT_SESSION_FEE + rate * people;
  const fill = ((people - 5) / (30 - 5)) * 100;

  return (
    <div className={`calc calc-${tone}`}>
      <div className="calc-top">
        <label htmlFor="team-size" className="calc-label">
          Team size
        </label>
        <output className="calc-people" htmlFor="team-size" aria-live="polite">
          {people >= 30 ? "30+" : people} <span>people</span>
        </output>
      </div>
      <input
        id="team-size"
        className="calc-range"
        type="range"
        min={5}
        max={30}
        step={1}
        value={people}
        style={{ ["--fill" as string]: `${fill}%` }}
        onChange={(e) => setPeople(Number(e.target.value))}
      />
      <div className="calc-ticks" aria-hidden="true">
        {HEADSHOT_TIERS.map((t) => (
          <button
            type="button"
            key={t.people}
            tabIndex={-1}
            className={rate === t.per ? "on" : ""}
            style={{ left: `${((t.people - 5) / 25) * 100}%` }}
            onClick={() => setPeople(t.people)}
          >
            {t.people}
          </button>
        ))}
        <button type="button" tabIndex={-1} className={rate === null ? "on" : ""} style={{ left: "100%" }} onClick={() => setPeople(30)}>
          30+
        </button>
      </div>
      <dl className="calc-out">
        <div>
          <dt>Per person</dt>
          <dd>{rate === null ? "Custom" : money(rate)}</dd>
        </div>
        <div>
          <dt>Session fee</dt>
          <dd>{money(HEADSHOT_SESSION_FEE)}</dd>
        </div>
        <div className="calc-total">
          <dt>Total</dt>
          <dd aria-live="polite">{total === null ? "Quote" : money(total)}</dd>
        </div>
      </dl>
      <p className="calc-note small">
        Includes setup, lighting, one backdrop, the online gallery and one retouched headshot per person, retouching free.
        {rate === null ? " Teams of 30 or more get a custom quote." : ""}
      </p>
      <Link href={`/book?service=headshots&team=${people >= 30 ? 30 : people}#booking`} className="btn">
        Book this headshot day <Arrow />
      </Link>
    </div>
  );
}
