import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { WEDDINGS_LD } from "@/lib/schema";
import Link from "next/link";
import LiquidHero from "@/components/heroes/LiquidHero";
import Lines from "@/components/Lines";
import Photo from "@/components/Photo";
import Arrow from "@/components/Arrow";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Wedding Photography and Film in Dallas-Fort Worth",
  description:
    "Wedding photography from $1,500 and wedding films from $2,000 across Dallas-Fort Worth. Full gallery edited, 40 retouched signature images included free. White weddings and traditional marriages.",
  alternates: { canonical: "/weddings" },
  openGraph: { type: "website", siteName: "Future MK Photos", locale: "en_US", title: "Weddings | Future MK Photos", url: "/weddings", images: ["/img/wd-terence.jpg"] },
};

const HERO = ["/img/wd-terence.jpg", "/img/wd-trad-couple.jpg", "/img/wd-heart-kiss.jpg", "/img/wd-engagement-red.jpg"];
const HERO_ALTS = [
  "Bride and groom face to face, outdoor wedding portrait",
  "Couple in matching red and black traditional attire",
  "Couple embracing in front of a white rose heart at their engagement party",
  "Engaged couple in gold and burgundy in front of a wall of red roses",
];

export default function Weddings() {
  return (
    <>
      <JsonLd data={WEDDINGS_LD} />
      <section className="hero hero-wd" aria-labelledby="wd-title">
        <LiquidHero images={HERO} alts={HERO_ALTS} />
        <div className="scrim-t" />
        <div className="scrim-b" />
        <div className="wrap hero-inner">
          <Lines as="h1" id="wd-title" className="display" lines={["The day,", "as it felt."]} delay={200} />
          <div className="hero-sub" data-reveal style={{ ["--i" as string]: 3 }}>
            <p className="lede">Wedding photography from $1,500 and wedding films from $2,000, anywhere in Dallas-Fort Worth.</p>
            <div className="btn-row">
              <Link href="/book?service=wedding#booking" className="btn">
                Check your date <Arrow />
              </Link>
              <a href="#packages" className="btn ghost">
                Packages
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="sect" aria-labelledby="wd-intro">
        <div className="wrap split">
          <div className="l-wide">
            <Lines id="wd-intro" className="h2 sm" lines={["Two families.", "One long day."]} />
            <p className="lede" data-reveal style={{ marginTop: 32, maxWidth: "40ch" }}>
              White weddings, traditional marriages, wine carrying, the reception that runs past midnight. We photograph and film the whole of it, and the people who made it happen.
            </p>
          </div>
          <figure className="r-narrow ph r-45" data-reveal>
            <Photo name="wd-staircase" alt="Bride and groom facing each other on a grand double staircase" sizes="(max-width: 900px) 100vw, 30vw" />
          </figure>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="sect on-night" id="packages" aria-labelledby="pk-title">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="pk-title" lines={["Photo, film,", "or both."]} />
            <p className="lede" data-reveal>
              Starting prices below. Premium collections with extended coverage are quoted on a planning call.
            </p>
          </div>
          <div className="offers" data-stagger>
            <article className="offer" data-reveal>
              <div className="ph">
                <Photo name="wd-kiss" alt="Bride and groom kiss at the altar" sizes="(max-width: 800px) 100vw, 50vw" />
              </div>
              <div className="offer-body">
                <h3 className="h3">Wedding photography</h3>
                <p className="offer-price">
                  <small>from</small>$1,500
                </p>
                <ul>
                  <li>Full wedding gallery, every delivered image edited</li>
                  <li>40 retouched signature images, included free</li>
                  <li>Online gallery for viewing, sharing and downloads</li>
                </ul>
                <Link href="/book?service=wedding#booking" className="btn">
                  Book photography <Arrow />
                </Link>
              </div>
            </article>
            <article className="offer" data-reveal>
              <div className="ph">
                <Photo name="wd-navy" alt="Bride smiling at her groom in a burgundy jacket" sizes="(max-width: 800px) 100vw, 50vw" />
              </div>
              <div className="offer-body">
                <h3 className="h3">Wedding film</h3>
                <p className="offer-price">
                  <small>from</small>$2,000
                </p>
                <ul>
                  <li>Full wedding film, edited and color graded start to finish</li>
                  <li>Ceremony and speeches captured in full</li>
                  <li>Online delivery, ready to share</li>
                </ul>
                <Link href="/book?service=wedding#booking" className="btn">
                  Book a film <Arrow />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="sect" aria-labelledby="wd-gal">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="wd-gal" lines={["From the", "galleries"]} />
            <p className="lede" data-reveal>
              Real couples, real days. Every photograph here is from a Future MK client gallery.
            </p>
          </div>
          <div className="edit-grid">
            {[
              ["wd-trad-couple", "Couple in matching red and black traditional attire"],
              ["wd-groomsmen", "Groom and groomsmen in lavender agbada and sunglasses"],
              ["wd-city-couple", "Couple in black and red traditional wear, holding each other close"],
              ["wd-heart", "Surprise proposal in front of a white rose heart and neon sign"],
              ["wd-lambe", "Bride and groom in traditional dress at their traditional marriage"],
              ["wd-fairy", "Reception table set with woven chargers and gold cutlery"],
              ["wd-x1", "Couple in front of a wall of red flowers"],
              ["wd-x2", "Couple in traditional attire sharing a close moment"],
              ["wd-x3", "Bride and groom dancing at their reception"],
              ["wd-x4", "Couple with their wedding party in black and red"],
              ["wd-x5", "Surprise proposal on one knee before a white rose heart"],
              ["wd-x6", "Engaged couple under an arch of red roses"],
            ].map(([n, a]) => (
              <figure key={n} className="ph zoom" data-reveal>
                <Photo name={n} alt={a} sizes="(max-width: 800px) 100vw, 55vw" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* EDITED VS RETOUCHED FOR WEDDINGS */}
      <section className="sect on-paper-2" aria-labelledby="wd-ret">
        <div className="wrap split">
          <div className="l">
            <Lines id="wd-ret" className="h2 sm" lines={["40 retouched,", "all of it free."]} />
          </div>
          <div className="r" data-stagger>
            <p className="lede" data-reveal>
              Every photo in your gallery is edited: color, brightness and contrast corrected, cropped and straightened. Forty of the best, chosen for portraits, details and key moments, are then retouched by hand in Photoshop.
            </p>
            <p className="body" data-reveal style={{ marginTop: 24 }}>
              Many photographers charge for every retouched photo. Ours are in the package price. Want more than forty? They can be added and quoted. Films are edited and color graded from start to finish; retouching applies to stills.
            </p>
          </div>
        </div>
      </section>

      <section className="sect" aria-labelledby="wd-faq">
        <div className="wrap split">
          <div className="l">
            <Lines id="wd-faq" className="h2 sm" lines={["Before you", "book."]} />
            <figure className="ph r-34" data-reveal style={{ marginTop: 40, maxWidth: 380 }}>
              <Photo name="wd-staircase" alt="Bride and groom on a staircase" sizes="380px" />
            </figure>
          </div>
          <div className="r" data-reveal>
            <Faq
              items={[
                ["Do you photograph traditional weddings?", "Yes. Traditional marriages, wine carrying and cultural ceremonies are a big part of our wedding work, alongside church and venue weddings."],
                ["Can we book photo and film together?", "Yes. Choose wedding on the booking page and mention both in your notes. Glen sends one written quote covering photo and film."],
                ["How do we hold our date?", "Send a booking request for your wedding date. Glen replies by email with a written quote and the next step to secure the date."],
                ["Do you travel outside Dallas-Fort Worth?", "Tell us where the wedding is in your request and Glen will cover travel in your quote."],
                ["How are photos delivered?", "In an online gallery where you and your guests can view, share and download."],
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
