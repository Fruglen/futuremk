import type { Metadata } from "next";
import Link from "next/link";
import BendWord from "@/components/heroes/BendWord";
import Lines from "@/components/Lines";
import { STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply to booking requests, sessions, galleries and use of photographs from Future MK Photos.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <section className="hero hero-legal" aria-labelledby="tm-title">
        <BendWord word="Terms" />
        <div className="wrap hero-inner">
          <Lines as="h1" id="tm-title" className="display" lines={["The fine print,", "kept short."]} delay={150} />
          <div className="hero-sub" data-reveal style={{ ["--i" as string]: 3 }}>
            <p className="lede">How booking requests, quotes, sessions and galleries work with {STUDIO.name}. Last updated December 7, 2026.</p>
          </div>
        </div>
      </section>
      <section className="sect">
        <div className="wrap split">
          <aside className="l legal-aside">
            <p className="lede">Your written quote and agreement for a booking take priority over this page. Questions: <a className="link" href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>.</p>
          </aside>
          <article className="r legal">
            <h2>Booking requests</h2>
            <p>A request sent through <Link className="link" href="/book">our booking page</Link> is not yet a confirmed booking. Your date is confirmed when we reply in writing with your quote and you accept it.</p>
            <h2>Prices</h2>
            <p>Prices on this site are in US dollars and are the same prices that appear on your quote. Packages marked &ldquo;from&rdquo; are starting prices; your quote lists exactly what is included. Travel outside {STUDIO.area} may be added and will always be shown on the quote.</p>
            <h2>Edited and retouched</h2>
            <p>Every delivered photo is edited (color, brightness, contrast, crop and straightening). The number of retouched photos named in your package is included free. Additional retouching is quoted on request. Video is edited and color graded, not retouched frame by frame.</p>
            <h2>Rescheduling</h2>
            <p>If you need to move your date, tell us as early as you can and we will offer the nearest available time. Specific rescheduling and cancellation terms are set out in your quote.</p>
            <h2>Delivery</h2>
            <p>Photographs and films are delivered through a private online gallery. Delivery dates are stated in your quote; Christmas mini session galleries are delivered by December 20.</p>
            <h2>Use of photographs</h2>
            <p>You may use your delivered photographs for personal use and, for corporate clients, for your business&apos;s own marketing, team pages and profiles. {STUDIO.name} keeps the copyright and may show the work in its portfolio unless you ask us not to.</p>
            <h2>Contact</h2>
            <p>{STUDIO.name}, {STUDIO.city}. {STUDIO.email}, {STUDIO.phone}.</p>
          </article>
        </div>
      </section>
    </>
  );
}
