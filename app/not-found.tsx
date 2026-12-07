import Link from "next/link";
import Lines from "@/components/Lines";

export default function NotFound() {
  return (
    <section className="hero hero-legal" aria-labelledby="nf-title">
      <div className="wrap hero-inner">
        <Lines as="h1" id="nf-title" className="display" lines={["Out of", "frame."]} />
        <div className="hero-sub">
          <p className="lede">That page is not here. The work, the prices and the calendar are.</p>
          <div className="btn-row">
            <Link className="btn" href="/">Home</Link>
            <Link className="btn ghost" href="/book">Book a date</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
