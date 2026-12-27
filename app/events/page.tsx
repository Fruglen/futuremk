import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { EVENTS_LD } from "@/lib/schema";
import Link from "next/link";
import SpiralGallery from "@/components/heroes/SpiralGallery";
import Lines from "@/components/Lines";
import Photo from "@/components/Photo";
import Arrow from "@/components/Arrow";
import Faq from "@/components/Faq";
import { EVENT_VIDEO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Corporate Event Photography, Event Video and Brand Content",
  description:
    "Corporate event photography and video across Dallas-Fort Worth. Event video from $1,200 for 4 hours. Brand content: 5 finished videos from $500. Conventions, galas, launches and celebrations.",
  alternates: { canonical: "/events" },
  openGraph: { type: "website", siteName: "Future MK Photos", locale: "en_US", title: "Events and Content | Future MK Photos", url: "/events", images: ["/img/ev-white-party.jpg"] },
};

const SPIRAL = [
  { name: "ev-convention", alt: "Guest smiling at the BCA-USA annual convention" },
  { name: "ev-white-party", alt: "Guests in all white posed in front of a fiftieth birthday banner" },
  { name: "ev-red-dress", alt: "Woman in a red gown celebrating with her guests" },
  { name: "ev-laughing", alt: "Guests in bright outfits laughing together at a house party" },
  { name: "ev-sorority", alt: "Sorority members posed on a staircase making their hand sign" },
  { name: "ev-mocha", alt: "Mothers' group in pink at their holiday dinner" },
  { name: "ev-dancefloor", alt: "Guests filling the room at a Valentine's party" },
  { name: "ev-vera", alt: "Woman in a pink gown between marquee number 50 letters at her birthday party" },
  { name: "ev-wine", alt: "Couple at a traditional wine carrying ceremony" },
  { name: "ev-leo", alt: "Guest of honor in a white suit beside his birthday balloons" },
  { name: "ev-grad-ceremony", alt: "Graduate in a kente stole holding her diploma at her graduation celebration" },
  { name: "ev-andin", alt: "Graduate in a navy gown and gold stole seated on a white sofa" },
  { name: "ev-neh", alt: "Six friends in evening dresses posed together at a dinner party" },
  { name: "ev-table", alt: "Gold-rimmed place setting with a believe place card at a holiday dinner" },
  { name: "ct-clothing", alt: "Model in a cream tracksuit and cap for a clothing brand shoot" },
  { name: "ev-decor", alt: "Reserved banquet table with purple floral centerpiece and gold chargers in a ballroom" },
];

export default function Events() {
  return (
    <>
      <JsonLd data={EVENTS_LD} />
      <section className="hero hero-ev" aria-labelledby="ev-title">
        <SpiralGallery items={SPIRAL} />
        <div className="ev-veil" />
        <div className="scrim-t" />
        <div className="wrap hero-inner">
          <Lines as="h1" id="ev-title" className="display" lines={["The room,", "remembered."]} delay={200} />
          <div className="hero-sub" data-reveal style={{ ["--i" as string]: 3 }}>
            <p className="lede">Corporate events, conventions and celebrations across Dallas-Fort Worth, in photographs and film. Brand content made for posting.</p>
            <div className="btn-row">
              <Link href="/book?service=event#booking" className="btn">
                Book event coverage <Arrow />
              </Link>
              <a href="#content" className="btn ghost">
                Brand content
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE COVER */}
      <section className="sect" aria-labelledby="cov-title">
        <div className="wrap split">
          <div className="l">
            <Lines id="cov-title" className="h2 sm" lines={["Every speaker.", "Every table."]} />
            <p className="lede" data-reveal style={{ marginTop: 28 }}>
              We move through the room so you do not have to. The keynote, the handshake, the award, the people who flew in for it.
            </p>
            <figure className="ph r-34 zoom" data-reveal style={{ marginTop: 40, maxWidth: 440 }}>
              <Photo name="ev-convention" alt="Guest smiling at the BCA-USA annual convention" sizes="(max-width: 900px) 90vw, 32vw" />
            </figure>
          </div>
          <div className="r">
            <ul className="cover-list" data-stagger>
              {[
                "Conferences and conventions",
                "Galas and award nights",
                "Product and brand launches",
                "Team days and offsites",
                "Holiday parties",
                "Milestone birthdays",
                "Graduation celebrations",
                "Association and alumni events",
              ].map((t) => (
                <li key={t} data-reveal>
                  {t}
                </li>
              ))}
            </ul>
            <figure className="ph r-32 zoom" data-reveal style={{ marginTop: 48 }}>
              <Photo name="ev-white-party" alt="Guests in all white posed in front of a fiftieth birthday banner" sizes="(max-width: 900px) 100vw, 50vw" />
            </figure>
          </div>
        </div>
      </section>

      {/* EVENT VIDEO */}
      <section className="sect on-night" id="video" aria-labelledby="vid-title">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="vid-title" lines={["Event video,", "by the hour."]} />
            <p className="lede" data-reveal>
              A finished event film, edited and color graded, delivered online and ready to share. Add still photos and the edited and retouched split is agreed in writing before the day.
            </p>
          </div>
          <div className="ev-video" data-stagger>
            {EVENT_VIDEO.map((t) => (
              <Link key={t.hours} href={`/book?service=event&hours=${t.hours}#booking`} className="tier" data-reveal style={{ textDecoration: "none" }}>
                <span className="hrs">
                  {t.hours}
                  <small> hours</small>
                </span>
                <span className="amt">${t.price.toLocaleString("en-US")}</span>
                <span className="small">Book {t.hours} hours of coverage</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND CONTENT */}
      <section className="sect" id="content" aria-labelledby="ct-title">
        <div className="wrap content-band">
          <div className="cb-pics" data-reveal>
            <figure className="ph r-45">
              <Photo name="ct-clothing" alt="Model in a cream tracksuit and cap for a clothing brand shoot" sizes="(max-width: 900px) 50vw, 25vw" />
            </figure>
            <figure className="ph r-45">
              <Photo name="ct-night" alt="Woman in a black gown on a rooftop above the city at night" sizes="(max-width: 900px) 50vw, 25vw" />
            </figure>
          </div>
          <div className="cb-copy" data-stagger>
            <Lines id="ct-title" className="h2 sm" lines={["Five videos,", "from $500."]} />
            <p className="lede" data-reveal style={{ margin: "28px 0 20px" }}>
              For businesses, brands and creators who post every week and are tired of filming it on a phone.
            </p>
            <ul className="body" data-reveal style={{ paddingLeft: "1.1em", margin: "0 0 32px" }}>
              <li>Five finished videos, edited and color corrected, ready to post</li>
              <li>Additional videos $100 each</li>
              <li>Photographs from the same shoot can be added to your quote</li>
            </ul>
            <div data-reveal>
              <Link href="/book?service=content#booking" className="btn">
                Book a content shoot <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="sect on-paper-2" aria-labelledby="evg-title">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="evg-title" lines={["Recent rooms"]} />
            <p className="lede" data-reveal>
              Conventions, holiday dinners, fiftieth birthdays and the dance floor after.
            </p>
          </div>
          <div className="edit-grid">
            {[
              ["ev-sorority", "Sorority members posed on a staircase making their hand sign"],
              ["ev-leo", "Guest of honor in a white suit beside his fortieth birthday balloons"],
              ["ev-red-dress", "Woman in a red gown celebrating with her guests"],
              ["ev-dancefloor", "Guests filling the room at a Valentine's party"],
              ["ev-wine", "Couple at a traditional wine carrying ceremony"],
              ["ev-mocha", "Mothers' group in pink at their holiday dinner"],
              ["ev-x1", "Parents-to-be at their baby shower among gold and green balloons"],
              ["ev-x2", "Surprise proposal set against a wall of red roses"],
              ["ev-x3", "Guests posing at a red rose heart wall"],
              ["ev-x4", "Three guests in evening gowns"],
              ["ev-x5", "Friends celebrating together at a birthday dinner"],
              ["ev-x6", "Guests in green posing by the Christmas tree at a holiday party"],
            ].map(([n, a]) => (
              <figure key={n} className="ph zoom" data-reveal>
                <Photo name={n} alt={a} sizes="(max-width: 800px) 100vw, 55vw" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sect" aria-labelledby="ev-faq">
        <div className="wrap split">
          <div className="l">
            <Lines id="ev-faq" className="h2 sm" lines={["Planning", "an event?"]} />
            <p className="body" data-reveal style={{ marginTop: 28 }}>
              Send the date, the venue and the run of show. Glen replies with a written quote.
            </p>
          </div>
          <div className="r" data-reveal>
            <Faq
              items={[
                ["How long does coverage need to be?", "Event video is booked in 4, 6 or 8 hour blocks at $1,200, $1,600 and $2,500."],
                ["Can you do photo and video at the same event?", "Yes. Add still photos to an event booking and the number of retouched images, included free, is agreed in writing before the day. All other images are edited."],
                ["Do you cover events outside Dallas-Fort Worth?", "Tell us the location in your request and Glen will quote it."],
                ["How do we receive the film and photos?", "Through an online gallery, ready to view, download and share."],
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
