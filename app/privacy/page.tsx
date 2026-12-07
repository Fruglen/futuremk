import type { Metadata } from "next";
import BendWord from "@/components/heroes/BendWord";
import Lines from "@/components/Lines";
import { STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Future MK Photos collects, uses and protects the information you share when you book or contact us.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <section className="hero hero-legal" aria-labelledby="pv-title">
        <BendWord word="Privacy" />
        <div className="wrap hero-inner">
          <Lines as="h1" id="pv-title" className="display" lines={["Your details", "stay with us."]} delay={150} />
          <div className="hero-sub" data-reveal style={{ ["--i" as string]: 3 }}>
            <p className="lede">What we collect when you book, why we keep it, and how to have it removed. Last updated December 7, 2026.</p>
          </div>
        </div>
      </section>
      <section className="sect">
        <div className="wrap split">
          <aside className="l legal-aside">
            <p className="lede">Questions about your data? Email <a className="link" href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a> or call <a className="link" href={STUDIO.phoneHref}>{STUDIO.phone}</a>.</p>
          </aside>
          <article className="r legal">
            <h2>Who we are</h2>
            <p>{STUDIO.name} is a photography and video studio based in {STUDIO.city}, serving {STUDIO.area}. This policy covers futuremk.com and the booking requests sent through it.</p>
            <h2>What we collect</h2>
            <p>When you send a booking request we receive the service, date and time you chose, your name, email address, phone number, and anything you add: company, location, team size and notes. We do not take payment details on this site.</p>
            <h2>How we use it</h2>
            <ul>
              <li>To reply to your request, confirm your date and send your quote.</li>
              <li>To plan and deliver your session, event or gallery.</li>
              <li>To keep a record of bookings so two clients are not given the same time.</li>
            </ul>
            <p>We do not sell your information and we do not add you to a mailing list without asking.</p>
            <h2>Where it is kept</h2>
            <p>Booking requests are stored by our website host and delivered to our studio inbox by an email delivery service. Your photographs are delivered through a private online gallery service. These providers process the data only to run those services for us.</p>
            <h2>Photographs</h2>
            <p>We may show photographs from sessions in our portfolio and on social media. If you would rather we did not use your images, tell us before or after your session and we will respect that.</p>
            <h2>How long we keep it</h2>
            <p>We keep booking records for as long as we need them to deliver your work and meet our business and tax obligations, then delete them.</p>
            <h2>Your choices</h2>
            <p>You can ask to see, correct or delete the information we hold about you at any time by emailing {STUDIO.email}.</p>
            <h2>Cookies</h2>
            <p>This site does not use advertising or tracking cookies.</p>
          </article>
        </div>
      </section>
    </>
  );
}
