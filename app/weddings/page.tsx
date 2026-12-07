import type { Metadata } from "next";
import HeroCanvas from "@/components/HeroCanvas";

export const metadata: Metadata = {
  title: "Wedding Photography & Film in Dallas–Fort Worth | Future MK Photos",
  description:
    "Wedding photography from $1,500 with 40 retouched signature images included free, and wedding film from $2,000. Premium collections quoted on consultation. Future MK Photos, Dallas–Fort Worth.",
  openGraph: {
    type: "website",
    title: "Weddings — Future MK Photos",
    description: "Wedding photography from $1,500 (40 retouched signature images included free). Wedding film from $2,000.",
    images: ["https://futuremk.com/assets-redesign/img/og-image.jpg"],
    url: "https://futuremk.com/weddings",
  },
};

function RibbonSet() {
  return (
    <div className="ribbon-set">
      <figure className="ribbon-frame"><img src="/assets-redesign/img/wedding-1.jpg" alt="" /></figure>
      <figure className="ribbon-frame"><img src="/assets-redesign/img/wedding-3.jpg" alt="" /></figure>
      <figure className="ribbon-frame"><img src="/assets-redesign/img/wedding-2.jpg" alt="" /></figure>
      <figure className="ribbon-frame"><img src="/assets-redesign/img/liquid-events.jpg" alt="" /></figure>
      <figure className="ribbon-frame"><img src="/assets-redesign/img/portrait-red.jpg" alt="" /></figure>
      <figure className="ribbon-frame"><img src="/assets-redesign/img/portrait-child.jpg" alt="" /></figure>
    </div>
  );
}

export default function Weddings() {
  return (
    <main>
      <section className="page-hero">
        <HeroCanvas />
        <div className="wrap">
          <p className="kicker">Weddings &amp; portraits</p>
          <h1 className="h-giant serif" style={{ marginTop: 22 }}>
            <span className="rl"><span>Weddings,</span></span>
            <span className="rl"><span>told properly.</span></span>
          </h1>
          <p className="lede">A wedding is a live event with no second take. We photograph and film it the way it actually felt — and finish the images by hand, the same standard as our corporate work.</p>
          <div className="hero-cta">
            <a className="btn" href="/book">Check your date</a>
            <a className="btn ghost" href="tel:+14699747444">Call (469) 974-7444</a>
          </div>
        </div>
        <div className="ribbon" aria-hidden="true">
          <div className="ribbon-track">
            <RibbonSet />
            <RibbonSet />
          </div>
        </div>
      </section>

      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="gallery-grid">
            <figure><img src="/assets-redesign/img/wedding-1.jpg" alt="Bride and groom in naval dress whites sharing a kiss beside a classic car" loading="lazy" /><figcaption className="caption">Wedding day — Dallas–Fort Worth.</figcaption></figure>
            <figure><img src="/assets-redesign/img/wedding-3.jpg" alt="Couple in traditional wedding dress sharing a kiss" loading="lazy" /><figcaption className="caption">Traditional celebrations, photographed as they are.</figcaption></figure>
            <figure><img src="/assets-redesign/img/wedding-2.jpg" alt="Groomsmen in traditional dress standing together outdoors" loading="lazy" /><figcaption className="caption">The people who stood with you.</figcaption></figure>
            <figure><img src="/assets-redesign/img/liquid-events.jpg" alt="A proposal moment beneath a floral arch" loading="lazy" /><figcaption className="caption">Proposals and engagements.</figcaption></figure>
            <figure><img src="/assets-redesign/img/portrait-red.jpg" alt="Portrait of a woman in a red dress holding a birthday cake" loading="lazy" /><figcaption className="caption">Portraits and celebrations.</figcaption></figure>
            <figure><img src="/assets-redesign/img/portrait-child.jpg" alt="Child's portrait in traditional dress, photographed in studio" loading="lazy" /><figcaption className="caption">Family portraits, finished by hand.</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap wed-grid">
          <div>
            <p className="kicker">Pricing</p>
            <h2 className="h-big serif" style={{ marginTop: 16 }}>From-prices, in the open.</h2>
            <svg className="brushline brush-serif" viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true"><path pathLength={100} d="M8 15 C 140 8, 260 20, 390 11 S 540 9, 592 12" /></svg>
            <p className="lede" style={{ marginTop: 18 }}>Premium collections are quoted on a consultation call — but the starting points are published, and every wedding package names its retouched count, included free.</p>
            <ul className="wed-list">
              <li><span>Wedding photography — 40 retouched signature images included free</span><b>from $1,500</b></li>
              <li><span>Wedding film — finished film, edited and color graded</span><b>from $2,000</b></li>
              <li><span>Portrait &amp; family sessions — 10 retouched images of your choice included free</span><b>$350</b></li>
            </ul>
          </div>
          <div>
            <p className="kicker">How booking works</p>
            <div className="steps" style={{ gridTemplateColumns: "1fr", marginTop: 22 }}>
              <div className="step" data-reveal><p className="n">Step 01</p><h3>Check your date</h3><p>Send a booking request from our <a href="/book">booking page</a>. Dates are held in the order couples ask.</p></div>
              <div className="step" data-reveal><p className="n">Step 02</p><h3>Plan the day</h3><p>We walk the timeline together — coverage, family photos, and the moments that cannot be missed.</p></div>
              <div className="step" data-reveal><p className="n">Step 03</p><h3>Relive it</h3><p>Your gallery of edited photos, with your retouched signature images finished by hand and included free.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sect final-cta has-halftone" style={{ paddingTop: 0 }}>
        <canvas className="halftone" aria-hidden="true"></canvas>
        <div className="wrap">
          <h2 className="h-big serif">Your date, checked in one call.</h2>
          <p>Tell us the date and the venue. We come back with coverage options and a clear quote.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn" href="/book">Check your date</a>
            <a className="btn ghost" href="tel:+14699747444">Call (469) 974-7444</a>
          </div>
        </div>
      </section>
    </main>
  );
}
