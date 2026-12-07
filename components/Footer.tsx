import Link from "next/link";
import { NAV, STUDIO } from "@/lib/site";
import Arrow from "./Arrow";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cta">
          <h2 className="h2 sm" data-reveal>
            Pick a date.
            <br />
            We bring the lights.
          </h2>
          <div data-reveal>
            <p className="lede" style={{ marginBottom: 28 }}>
              Choose a service, a day and a start time. Your request lands in our inbox and Glen replies by email to confirm the date and send a written quote.
            </p>
            <div className="btn-row">
              <Link href="/book" className="btn">
                Book a date <Arrow />
              </Link>
              <a href={STUDIO.phoneHref} className="btn ghost">
                Call {STUDIO.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="footer-cols">
          <div>
            <h2>Studio</h2>
            <ul>
              <li>{STUDIO.name}</li>
              <li>{STUDIO.city}</li>
              <li>Serving {STUDIO.area} since {STUDIO.since}</li>
            </ul>
          </div>
          <div>
            <h2>Work</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a></li>
              <li><a href={STUDIO.phoneHref}>{STUDIO.phone}</a></li>
              <li><Link href="/book">Book online</Link></li>
            </ul>
          </div>
          <div>
            <h2>Follow</h2>
            <ul>
              <li><a href={STUDIO.instagram} target="_blank" rel="noopener noreferrer">Instagram {STUDIO.instagramHandle}</a></li>
              <li><a href={STUDIO.galleries} target="_blank" rel="noopener noreferrer">Client galleries</a></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="footer-name" aria-hidden="true">Future MK</p>
      <div className="wrap footer-legal">
        <span>© {new Date().getFullYear()} {STUDIO.name}. Every photograph on this site is our own work.</span>
        <span>
          <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
        </span>
      </div>
    </footer>
  );
}
