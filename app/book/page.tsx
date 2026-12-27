import type { Metadata } from "next";
import { Suspense } from "react";
import Halftone from "@/components/heroes/Halftone";
import BookingFlow from "@/components/BookingFlow";
import Lines from "@/components/Lines";
import { STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Date",
  description:
    "Book Future MK Photos online: choose a service, a date and a start time. Your request goes straight to info@futuremk.com and Glen confirms by email. Headshots, events, content, weddings, portraits and Christmas minis.",
  alternates: { canonical: "/book" },
  openGraph: { type: "website", siteName: "Future MK Photos", locale: "en_US", title: "Book a Date | Future MK Photos", url: "/book", images: ["/img/og.jpg"] },
};

export default function Book() {
  return (
    <>
      <section className="hero hero-bk" aria-labelledby="bk-title">
        <div className="bk-hero-art">
          <Halftone src="/img/ct-smoke.jpg" alt="Halftone dot rendering of a studio portrait, a man exhaling a cloud of smoke" />
        </div>
        <div className="scrim-t" />
        <div className="wrap hero-inner">
          <Lines as="h1" id="bk-title" className="display" lines={["Book your", "date."]} delay={200} />
          <div className="hero-sub" data-reveal style={{ ["--i" as string]: 3 }}>
            <p className="lede">
              Four short steps: service, date, time, details. Your request goes straight to {STUDIO.email}, and Glen replies to confirm.
            </p>
            <a href="#booking" className="btn">
              Start booking{" "}
              <svg className="arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 3v13M4.5 11 10 16.5 15.5 11" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </a>
          </div>
          <p className="hero-hint" style={{ marginTop: 18 }}>
            <span className="dot" aria-hidden="true" /> <span className="hint-mouse">Run your cursor through the dots</span><span className="hint-touch">Tap or drag across the dots</span>
          </p>
        </div>
      </section>

      <section className="sect bk-sect" id="booking" aria-labelledby="booking-title">
        <div className="wrap">
          <h2 className="h2 sm" id="booking-title" style={{ marginBottom: 40 }}>
            Four steps, two minutes
          </h2>
          <Suspense fallback={<p className="lede">Loading the calendar…</p>}>
            <BookingFlow />
          </Suspense>
        </div>
      </section>
    </>
  );
}
