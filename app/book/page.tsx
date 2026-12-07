import type { Metadata } from "next";
import HeroCanvas from "@/components/HeroCanvas";

export const metadata: Metadata = {
  title: "Book Your Date — Future MK Photos | Dallas–Fort Worth Photography & Film",
  description:
    "Book Future MK Photos online: pick your service, pick your date and time, and send your request. We reply from info@futuremk.com to confirm. Weddings, headshots, events and content in Dallas–Fort Worth.",
  openGraph: {
    type: "website",
    title: "Book Your Date — Future MK Photos",
    description: "Pick a service, a date and a time. Your request comes straight to us, and we confirm by email. Dallas–Fort Worth.",
    images: ["https://futuremk.com/assets-redesign/img/og-image.jpg"],
    url: "https://futuremk.com/book",
  },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Booking — Future MK Photos",
  provider: { "@type": "Photographer", name: "Future MK Photos", telephone: "+1-469-974-7444", email: "info@futuremk.com", address: { "@type": "PostalAddress", addressLocality: "Richardson", addressRegion: "TX", addressCountry: "US" } },
  areaServed: "Dallas–Fort Worth, Texas",
  description: "Online booking requests for wedding photography and film, portrait and family sessions, corporate headshots, event video and content packages.",
};

const services: Array<{ value: string; name: string; price: string; desc: string; minis?: boolean }> = [
  { value: "Wedding Photography — from $1,500", name: "Wedding Photography", price: "from $1,500", desc: "Full gallery, every image edited. 40 retouched signature images included free." },
  { value: "Wedding Film — from $2,000", name: "Wedding Film", price: "from $2,000", desc: "Full film, edited and color graded. Ceremony and speeches captured in full." },
  { value: "Portrait & Family Session — $350", name: "Portrait & Family Session", price: "$350", desc: "One session, one location. 10 retouched images of your choice included free." },
  { value: "Corporate Headshots — $595 session + per-person rate", name: "Corporate Headshots", price: "$595 session + per-person", desc: "The studio comes to your office. One retouched headshot per person included free." },
  { value: "Event Video — 4 hours, $1,200", name: "Event Video · 4 hours", price: "$1,200", desc: "Finished event film, edited and color graded, delivered online." },
  { value: "Event Video — 6 hours, $1,600", name: "Event Video · 6 hours", price: "$1,600", desc: "Finished event film, edited and color graded, delivered online." },
  { value: "Event Video — 8 hours, $2,500", name: "Event Video · 8 hours", price: "$2,500", desc: "Full-day coverage. Finished event film, edited and color graded." },
  { value: "Content Package — 5 videos, from $500", name: "Content Package · 5 videos", price: "from $500", desc: "Five finished videos, ready to post. Additional videos $100 each." },
  { value: "Christmas Mini Session — $200", name: "Christmas Mini Session", price: "$200", desc: "15 minutes at Prairie Creek Park, Richardson. Sat Dec 12 or Sat Dec 19, 2–5 PM. All photos edited, delivered in an online gallery.", minis: true },
];

export default function Book() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="page-hero">
        <HeroCanvas />
        <div className="wrap">
          <p className="kicker">Book your date</p>
          <h1 className="h-giant" style={{ marginTop: 22 }}>
            <span className="rl"><span>Pick a date.</span></span>
            <span className="rl"><span>We handle the rest.</span></span>
          </h1>
          <p className="lede">No accounts, no calendar apps, nothing to sign up for. Choose what you need, choose a day and a time, and send it — your request comes straight to our inbox, and we reply from <strong>info@futuremk.com</strong> to confirm your date and your quote.</p>
          <div className="steps" style={{ marginTop: 38 }}>
            <div className="step"><p className="n">Step 01</p><h3>Pick</h3><p>Choose your service, a date, and a start time that suits you.</p></div>
            <div className="step"><p className="n">Step 02</p><h3>Send</h3><p>Your request lands directly in our email — nothing in between.</p></div>
            <div className="step"><p className="n">Step 03</p><h3>We confirm</h3><p>We reply by email to confirm your date and send your itemized quote.</p></div>
            <div className="step"><p className="n">Step 04</p><h3>Shoot day</h3><p>We show up planned, shoot the day, and deliver your gallery.</p></div>
          </div>
        </div>
      </section>

      <section className="sect" id="book" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <form id="book-form" noValidate>
            <div className="book-grid">

              <div className="book-block">
                <div className="book-block-head">
                  <span className="book-step-n">01</span>
                  <div>
                    <h2 className="book-h">What are we shooting?</h2>
                    <p className="book-sub">Published prices — the same numbers on your quote.</p>
                  </div>
                </div>
                <div className="svc-grid" role="radiogroup" aria-label="Choose a service">
                  {services.map((s) => (
                    <label key={s.value} className={s.minis ? "svc-card svc-mini" : "svc-card"}>
                      <input type="radio" name="service" value={s.value} {...(s.minis ? { "data-minis": "1" } : {})} />
                      <span className="svc-name">{s.name}</span>
                      <span className="svc-price">{s.price}</span>
                      <span className="svc-desc">{s.desc}</span>
                    </label>
                  ))}
                </div>
                <p className="bk-error" data-error-for="service" hidden>Please choose a service.</p>
              </div>

              <div className="book-block">
                <div className="book-block-head">
                  <span className="book-step-n">02</span>
                  <div>
                    <h2 className="book-h">Pick your date &amp; time</h2>
                    <p className="book-sub" id="cal-note">Booking opens 90 days ahead. Start times are on the hour.</p>
                  </div>
                </div>
                <div className="cal" aria-label="Booking calendar">
                  <div className="cal-head">
                    <button type="button" className="cal-nav" id="cal-prev" aria-label="Previous month">←</button>
                    <p className="cal-month" id="cal-month" aria-live="polite"></p>
                    <button type="button" className="cal-nav" id="cal-next" aria-label="Next month">→</button>
                  </div>
                  <div className="cal-dow" aria-hidden="true">
                    <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                  </div>
                  <div className="cal-grid" id="cal-grid" role="grid" aria-label="Choose a date"></div>
                </div>
                <p className="bk-error" data-error-for="date" hidden>Please pick a date.</p>
                <p className="bk-picked" id="picked-date" hidden></p>
                <div className="slot-wrap" id="slot-wrap" hidden>
                  <p className="slot-label" id="slot-label">Start time</p>
                  <div className="slot-grid" id="slot-grid" role="radiogroup" aria-label="Choose a start time"></div>
                  <p className="bk-error" data-error-for="time" hidden>Please pick a start time.</p>
                </div>
              </div>

              <div className="book-block">
                <div className="book-block-head">
                  <span className="book-step-n">03</span>
                  <div>
                    <h2 className="book-h">Your details</h2>
                    <p className="book-sub">We reply to this email address to confirm.</p>
                  </div>
                </div>
                <div className="bk-fields">
                  <div className="bk-field">
                    <label htmlFor="bk-name">Your name *</label>
                    <input id="bk-name" name="name" type="text" autoComplete="name" required />
                    <p className="bk-error" data-error-for="name" hidden>Please tell us your name.</p>
                  </div>
                  <div className="bk-field">
                    <label htmlFor="bk-email">Email *</label>
                    <input id="bk-email" name="email" type="email" autoComplete="email" required />
                    <p className="bk-error" data-error-for="email" hidden>Please enter a valid email address.</p>
                  </div>
                  <div className="bk-field">
                    <label htmlFor="bk-phone">Phone *</label>
                    <input id="bk-phone" name="phone" type="tel" autoComplete="tel" required />
                    <p className="bk-error" data-error-for="phone" hidden>Please enter a phone number.</p>
                  </div>
                  <div className="bk-field">
                    <label htmlFor="bk-location">Event location</label>
                    <input id="bk-location" name="location" type="text" autoComplete="off" placeholder="Venue, city, or your office address" />
                  </div>
                  <div className="bk-field bk-field-wide">
                    <label htmlFor="bk-notes">Anything we should know?</label>
                    <textarea id="bk-notes" name="notes" rows={4} placeholder="Tell us about the day — headcount, timeline, the moments that matter."></textarea>
                  </div>
                </div>
                <input type="text" name="_honey" className="bk-honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              </div>
            </div>

            <div className="bk-summary" id="bk-summary">
              <p className="bk-summary-line" id="bk-summary-line">Choose a service, a date and a time above — your request summary will appear here.</p>
              <button type="submit" className="btn" id="bk-submit">Send booking request</button>
            </div>
            <p className="bk-error bk-error-main" id="bk-error-main" hidden></p>
            <p className="bk-fineprint">Sending a request does not hold your date — your date is yours once we confirm by email. Prefer to talk? Call <a href="tel:+14699747444">(469) 974-7444</a> or email <a href="mailto:info@futuremk.com">info@futuremk.com</a>.</p>
          </form>

          <div className="bk-done" id="book-done" hidden>
            <p className="kicker" style={{ justifyContent: "center" }}>Request received</p>
            <h2 className="h-big" style={{ marginTop: 16, textAlign: "center" }}>Thank you — it&rsquo;s with us.</h2>
            <p className="bk-done-line" id="bk-done-line"></p>
            <p className="bk-done-copy">Your request went straight to our inbox. We will reply from <strong>info@futuremk.com</strong> to confirm your date and send your quote. Your date is held once we confirm by email — if you have not heard from us within one business day, call <a href="tel:+14699747444">(469) 974-7444</a>.</p>
          </div>

          <noscript>
            <p className="bk-fineprint" style={{ marginTop: 20 }}>Online booking needs JavaScript turned on. You can always book by phone at <a href="tel:+14699747444">(469) 974-7444</a> or by email at <a href="mailto:info@futuremk.com">info@futuremk.com</a>.</p>
          </noscript>
        </div>
      </section>
    </main>
  );
}
