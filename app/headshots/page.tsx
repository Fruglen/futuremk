import type { Metadata } from "next";
import HeroCanvas from "@/components/HeroCanvas";

export const metadata: Metadata = {
  title: "Team Headshots in Dallas–Fort Worth — Published Pricing | Future MK Photos",
  description:
    "Team headshots photographed at your office in Dallas–Fort Worth. Session fee $595 plus per-person rates published in full. One retouched headshot per person, retouching included free.",
  openGraph: {
    type: "website",
    title: "Team Headshots — Future MK Photos",
    description: "Studio-quality team headshots at your office. Full pricing published. Retouching included free.",
    images: ["https://futuremk.com/assets-redesign/img/og-image.jpg"],
    url: "https://futuremk.com/headshots",
  },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Team Headshots",
  provider: { "@type": "Photographer", name: "Future MK Photos", telephone: "+1-469-974-7444", email: "info@futuremk.com", address: { "@type": "PostalAddress", addressLocality: "Richardson", addressRegion: "TX", addressCountry: "US" } },
  areaServed: "Dallas–Fort Worth, Texas",
  description: "On-site team headshot sessions: $595 session fee plus per-person rates, one retouched headshot per person included free.",
};

export default function Headshots() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="page-hero">
        <HeroCanvas />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">Team headshots · On-site</p>
            <h1 className="h-giant" style={{ marginTop: 22 }}>
              <span className="rl"><span>Studio headshots,</span></span>
              <span className="rl"><span>in your office.</span></span>
            </h1>
            <p className="lede">We set up a full studio in your conference room, photograph your whole team in short guided slots, and deliver one consistent, brand-ready look — with one retouched headshot per person, included free.</p>
            <div className="hero-cta">
              <a className="btn" href="/book">Request your date</a>
              <a className="btn ghost" href="#pricing">See the full card</a>
            </div>
          </div>
          <div>
            <div className="dither" data-dither>
              <img src="/assets-redesign/img/strip-headshots.jpg" alt="Studio team headshot of a man in a navy suit against a light backdrop, hand-finished and retouched" width={760} height={1150} />
            </div>
            <p className="caption">The difference is the finish. Move across the portrait — the print dots resolve into the retouched photo, included free on every headshot.</p>
          </div>
        </div>
      </section>

      <section className="sect has-ascii" style={{ paddingTop: 0 }}>
        <div className="ascii-field" aria-hidden="true"><div className="ascii-layer ascii-base"></div><div className="ascii-layer ascii-reveal"></div></div>
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">How it works</p>
            <h2 className="h-med" style={{ marginTop: 16 }}>Built around your team&rsquo;s calendar.</h2>
          </div>
          <div className="steps">
            <div className="step" data-reveal><p className="n">Step 01</p><h3>Plan</h3><p>A short call: headcount, the look you want, and a schedule that fits your team&rsquo;s day.</p></div>
            <div className="step" data-reveal><p className="n">Step 02</p><h3>We set up</h3><p>Setup, lighting and one backdrop — a full studio in your space, included in the session fee.</p></div>
            <div className="step" data-reveal><p className="n">Step 03</p><h3>Shoot</h3><p>Short, guided slots for each person, photos reviewed as we go. Minimal disruption is the point.</p></div>
            <div className="step" data-reveal><p className="n">Step 04</p><h3>Deliver</h3><p>An online gallery with every photo edited, one retouched headshot per person, and files sized for LinkedIn, your website and your Google profile.</p></div>
          </div>
        </div>
      </section>

      <section className="sect" id="pricing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">Pricing</p>
            <h2 className="h-big" style={{ marginTop: 16 }}>Published in full.</h2>
            <p className="lede">Session fee $595 — setup, lighting, one backdrop and the online gallery. Then a per-person rate that drops as your team grows. One retouched headshot per person is included free; additional selected images are delivered edited.</p>
          </div>
          <div className="price-table" data-reveal>
            <table>
              <thead><tr><th>Team size</th><th className="num">Per person</th><th className="num">Session + team total</th></tr></thead>
              <tbody>
                <tr><td>5 people</td><td className="num">$245</td><td className="num">$1,820</td></tr>
                <tr><td>10 people</td><td className="num">$215</td><td className="num">$2,745</td></tr>
                <tr><td>15 people</td><td className="num">$185</td><td className="num">$3,370</td></tr>
                <tr className="pop"><td>25 people<span className="pop-tag">Lowest per-person rate</span></td><td className="num">$165</td><td className="num">$4,720</td></tr>
                <tr><td>30+ people</td><td className="num">Custom</td><td className="num">Itemized quote</td></tr>
              </tbody>
            </table>
          </div>
          <div className="price-note grainy">
            <p>Every quote separates three named lines — session fee, per-person rate, and a usage license (six months of web and social use; paid-ad use priced on top, openly). Never one lump sum.</p>
            <a className="btn" href="/book">Request your date</a>
          </div>
        </div>
      </section>

      <section className="sect has-clouds" style={{ paddingTop: 0 }}>
        <div className="clouds" aria-hidden="true"><i></i><i></i><i></i></div>
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">Questions</p>
            <h2 className="h-med" style={{ marginTop: 16 }}>Before you book.</h2>
          </div>
          <div className="faq">
            <details><summary>What is the difference between edited and retouched?</summary><div className="a">Edited: color corrected, brightness and contrast balanced, straightened and cropped — applied to every delivered photo. Retouched: hand-finished in Photoshop — skin smoothed, blemishes and stray hairs removed, teeth and eyes brightened, distractions removed. Retouching is included free on the named count.</div></details>
            <details><summary>How much space do you need?</summary><div className="a">Tell us what space you have on the consultation call — a conference room or a clear corner of your office is the usual setup — and we plan the studio around it.</div></details>
            <details><summary>How long does each person take?</summary><div className="a">Each person gets a short, guided slot, and we confirm exact timing for your headcount when we plan your day.</div></details>
            <details><summary>How fast do we get our photos?</summary><div className="a">Your delivery window is confirmed in writing on your quote before you book.</div></details>
            <details><summary>Can you match our existing headshots for new hires?</summary><div className="a">Ask us about matching new-hire headshots to your current look on your consultation call, and we will plan the setup to match.</div></details>
            <details><summary>What does the usage license cover?</summary><div className="a">Six months of web and social use, named as its own line in every quote. Paid advertising use is priced on top, openly.</div></details>
          </div>
        </div>
      </section>

      <section className="sect final-cta has-galaxy" style={{ paddingTop: 0 }}>
        <div className="galaxy" aria-hidden="true"><img src="/assets-redesign/img/hero-retouched.jpg" alt="" /></div>
        <div className="wrap">
          <h2 className="h-big">Tell us your headcount and your date.</h2>
          <p>We come back with a plan for the day and a flat, itemized quote.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn" href="/book">Request your date</a>
            <a className="btn ghost" href="tel:+14699747444">Call (469) 974-7444</a>
          </div>
        </div>
      </section>
    </main>
  );
}
