import type { Metadata } from "next";
import Link from "next/link";
import SnowSwap from "@/components/heroes/SnowSwap";
import Lines from "@/components/Lines";
import Photo from "@/components/Photo";
import Arrow from "@/components/Arrow";
import Faq from "@/components/Faq";
import { MINIS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Christmas Mini Sessions, Saturday Dec 12, Richardson",
  description:
    "Christmas mini sessions at Prairie Creek Park, Richardson: Saturday Dec 12, 2:00 to 5:00 PM, 15 minutes, $200 per family, 7 families only. Overflow date Dec 19. Gallery by Dec 20.",
  alternates: { canonical: "/christmas-minis" },
  openGraph: { type: "website", siteName: "Future MK Photos", locale: "en_US", title: "Christmas Minis, Dec 12 | Future MK Photos", url: "/christmas-minis", images: ["/img/xm-formal.jpg"] },
};

export default function ChristmasMinis() {
  return (
    <>
      <section className="hero hero-xm" aria-labelledby="xm-title">
        <SnowSwap
          scenes={[
            { name: "xm-formal", alt: "Family of five in formal Christmas wear on a vintage sofa" },
            { name: "xm-pajama-studio", alt: "Family of six in matching Christmas pajamas between two trees" },
            { name: "xm-pajama-rug", alt: "Two women in matching Christmas pajamas between the trees" },
            { name: "xm-brothers", alt: "Three brothers in white tops between Christmas trees" },
          ]}
        />
        <div className="scrim-t" />
        <div className="scrim-b" />
        <div className="wrap hero-inner">
          <Lines as="h1" id="xm-title" className="display" lines={["Christmas minis,", "Dec 12."]} delay={200} />
          <div className="hero-sub" data-reveal style={{ ["--i" as string]: 3 }}>
            <p className="lede">
              Fifteen minutes at Prairie Creek Park, Richardson. $200 per family, seven families, 2:00 to 5:00 PM.
            </p>
            <div className="btn-row">
              <Link href="/book?service=minis#booking" className="btn">
                Claim a slot <Arrow />
              </Link>
            </div>
          </div>
          <p className="hero-hint" style={{ marginTop: 18 }}>
            <span className="dot" aria-hidden="true" /> Tap the photo to see another family
          </p>
        </div>
      </section>

      <section className="sect on-accent" aria-labelledby="xm-facts">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="xm-facts" lines={["The details"]} />
            <p className="lede" data-reveal>
              One price, one afternoon, a gallery in time for the holidays.
            </p>
          </div>
          <dl className="mini-facts" data-stagger>
            <div data-reveal>
              <dt>Date</dt>
              <dd>Sat Dec 12</dd>
            </div>
            <div data-reveal>
              <dt>Time</dt>
              <dd>2:00 to 5:00 PM</dd>
            </div>
            <div data-reveal>
              <dt>Place</dt>
              <dd>Prairie Creek Park</dd>
            </div>
            <div data-reveal>
              <dt>Price</dt>
              <dd>${MINIS.price} per family</dd>
            </div>
            <div data-reveal>
              <dt>Session</dt>
              <dd>15 minutes</dd>
            </div>
            <div data-reveal>
              <dt>Families</dt>
              <dd>7 only</dd>
            </div>
            <div data-reveal>
              <dt>Overflow date</dt>
              <dd>Sat Dec 19</dd>
            </div>
            <div data-reveal>
              <dt>Gallery</dt>
              <dd>By {MINIS.galleryBy}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="sect" aria-labelledby="xm-get">
        <div className="wrap split">
          <div className="l">
            <Lines id="xm-get" className="h2 sm" lines={["What you", "take home."]} />
            <p className="lede" data-reveal style={{ marginTop: 28 }}>
              Your edited photos in an online gallery, plus five retouched by hand, free. Ready for the cards, the wall and the group chat by Dec 20.
            </p>
            <div className="btn-row" data-reveal style={{ marginTop: 32 }}>
              <Link href="/book?service=minis#booking" className="btn">
                Pick your time <Arrow />
              </Link>
            </div>
          </div>
          <div className="r">
            <div className="edit-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <figure className="ph r-45" data-reveal style={{ gridColumn: "1" }}>
                <Photo name="xm-kids-tree" alt="Couple in a silver gown and green velvet beside the Christmas tree" sizes="(max-width: 900px) 50vw, 25vw" />
              </figure>
              <figure className="ph r-45" data-reveal style={{ gridColumn: "2", marginTop: "18%" }}>
                <Photo name="xm-pajama-stairs" alt="Couple dressed up on a garland staircase" sizes="(max-width: 900px) 50vw, 25vw" />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="sect on-paper-2" aria-labelledby="xm-faq">
        <div className="wrap split">
          <div className="l">
            <Lines id="xm-faq" className="h2 sm" lines={["Mini session", "questions"]} />
            <figure className="ph r-45" data-reveal style={{ marginTop: 40, maxWidth: 380 }}>
              <Photo name="xm-studio-eight" alt="Couple posing beside a lit Christmas tree" sizes="380px" />
            </figure>
          </div>
          <div className="r" data-reveal>
            <Faq
              items={[
                ["What if all seven slots are taken on Dec 12?", "Choose Saturday Dec 19, the overflow date. Same park, same times, same price."],
                ["How long is a mini session?", "Fifteen minutes. Arrive a few minutes early so the whole family is ready when your slot begins."],
                ["What do we receive?", "Your edited photos in an online gallery, with five retouched images included free, delivered by Dec 20."],
                ["How do I reserve?", "Pick a time on the booking page. Glen replies by email to confirm your slot."],
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
