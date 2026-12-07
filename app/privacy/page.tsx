import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — Future MK Photos",
  description: "How Future MK Photos handles the details you send through this website.",
};

export default function Privacy() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">Privacy</p>
          <h1 className="h-big" style={{ marginTop: 16 }}>Your details stay yours.</h1>
          <p className="lede" style={{ marginTop: 20 }}>When you send a booking request on this site, we receive your name, email, phone number, and the details of the shoot you are planning. We use them for one thing: replying to you, confirming your date, and preparing your quote and your session.</p>
          <p className="lede" style={{ marginTop: 16 }}>We do not sell your information, and we do not add you to a marketing list because you asked about a date. Photos from your session are delivered through your private online gallery and are never published without your permission.</p>
          <p className="lede" style={{ marginTop: 16 }}>Questions about your information: <a href="mailto:info@futuremk.com">info@futuremk.com</a> or <a href="tel:+14699747444">(469) 974-7444</a>.</p>
        </div>
      </section>
    </main>
  );
}
