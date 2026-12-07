import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms — Future MK Photos",
  description: "The plain terms behind booking Future MK Photos in Dallas–Fort Worth.",
};

export default function Terms() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">Terms</p>
          <h1 className="h-big" style={{ marginTop: 16 }}>Booked in the open.</h1>
          <p className="lede" style={{ marginTop: 20 }}>A booking request sent through this website is a request, not a confirmed booking. Your date is held once we confirm it by email, together with your itemized quote — session fee, per-person rate, and usage license named as separate lines, never one lump sum.</p>
          <p className="lede" style={{ marginTop: 16 }}>Prices published on this site are the prices on your quote for the work described. Travel outside Dallas–Fort Worth is quoted up front, never added later. Your written quote and confirmation email are the agreement between us for your session.</p>
          <p className="lede" style={{ marginTop: 16 }}>Questions: <a href="mailto:info@futuremk.com">info@futuremk.com</a> or <a href="tel:+14699747444">(469) 974-7444</a>.</p>
        </div>
      </section>
    </main>
  );
}
