import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { PORTRAITS_LD } from "@/lib/schema";
import Link from "next/link";
import DepthParallax from "@/components/heroes/DepthParallax";
import Lines from "@/components/Lines";
import Photo from "@/components/Photo";
import Arrow from "@/components/Arrow";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Portrait and Family Photography, $350",
  description:
    "Portrait and family sessions in Dallas-Fort Worth for $350: one session, one location, 10 retouched images of your choice included free. Maternity, graduation, birthdays and family portraits.",
  alternates: { canonical: "/portraits" },
  openGraph: { type: "website", siteName: "Future MK Photos", locale: "en_US", title: "Portraits and Family | Future MK Photos", url: "/portraits", images: ["/img/pt-flower-maternity.jpg"] },
};

export default function Portraits() {
  return (
    <>
      <JsonLd data={PORTRAITS_LD} />
      <section className="hero hero-pt" aria-labelledby="pt-title">
        <DepthParallax
          layers={[
            { name: "pt-family-dark", alt: "Family portrait of a couple holding their toddler son on a grey studio backdrop", x: 56, y: 10, w: 26, z: -420 },
            { name: "pt-flower-maternity", alt: "Maternity portrait in front of a giant white flower", x: 6, y: 8, w: 17, z: -160 },
            { name: "pt-grad-medal", alt: "Graduate in a blue gown holding up her medal at sunset", x: 77, y: 34, w: 16, z: 40 },
            { name: "pt-arlette", alt: "Woman in a black tulle gown seated against a gold studio backdrop", x: 30, y: 4, w: 15, z: -280 },
            { name: "pt-child-cameroon", alt: "Young girl in a Cameroonian toghu dress photographed from above on dark fur", x: 64, y: 52, w: 14, z: 160 },
            { name: "pt-blue-gown", alt: "Maternity portrait in a flowing sky-blue gown on a misty blue set", x: 14, y: 46, w: 24, z: -60 },
            { name: "pt-lilac", alt: "Graduate in a lilac dress seated in a cream studio set", x: 44, y: 40, w: 13, z: 120 },
            { name: "pt-toddler-grass", alt: "Studio maternity portrait in a blush pink tulle gown", x: 86, y: 4, w: 12, z: -220 },
          ]}
        />
        <div className="scrim-b" />
        <div className="wrap hero-inner">
          <Lines as="h1" id="pt-title" className="display" lines={["You, framed", "for the wall."]} delay={200} />
          <div className="hero-sub" data-reveal style={{ ["--i" as string]: 3 }}>
            <p className="lede">Portrait and family sessions for $350. One session, one location, 10 retouched images of your choice included free.</p>
            <div className="btn-row">
              <Link href="/book?service=portrait#booking" className="btn">
                Book a session <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sect" aria-labelledby="pt-what">
        <div className="wrap split">
          <div className="l">
            <Lines id="pt-what" className="h2 sm" lines={["One session.", "$350."]} />
          </div>
          <div className="r" data-stagger>
            <p className="lede" data-reveal>
              Pick the place: a studio set, a park at golden hour, your living room, the steps of your campus. We plan the light and the poses so you can be yourself in front of the camera.
            </p>
            <ul className="cover-list" data-reveal style={{ marginTop: 40 }}>
              <li>One session, one location</li>
              <li>10 retouched images, your choice, free</li>
              <li>Every other delivered image edited</li>
              <li>Online gallery to view, share, download</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sect on-night" aria-labelledby="pt-types">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="pt-types" lines={["Sessions we", "photograph"]} />
            <p className="lede" data-reveal>
              The same $350 session covers each of these. Bigger productions with sets and styling are quoted on a call.
            </p>
          </div>
          <div className="types" data-stagger>
            {[
              ["Maternity", "pt-pink-maternity", "Expectant mother in a pink tulle gown"],
              ["Family", "pt-family-green", "Couple in emerald velvet, studio portrait"],
              ["Graduation", "pt-grad-skyline", "Graduate in cap and gown with the city skyline behind"],
              ["Birthdays", "pt-cake", "Woman celebrating her birthday with a cake"],
              ["Kids and babies", "pt-one-year", "One-year-old at a cake smash in red sneakers"],
              ["Personal brand", "pt-blu", "Woman leaning on a wall downtown"],
              ["Couples", "wd-engagement-red", "Couple in gold and burgundy in front of red roses"],
              ["Milestones", "pt-fifteen", "Teen posing beside silver number fifteen balloons"],
            ].map(([t, n, a]) => (
              <Link key={t} href="/book?service=portrait#booking" className="type" data-reveal>
                <Photo name={n} alt={a} sizes="(max-width: 900px) 50vw, 25vw" />
                <span className="t-name">{t}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sect" aria-labelledby="pt-gal">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="pt-gal" lines={["Light first,", "then you."]} />
            <p className="lede" data-reveal>
              Studio backdrops, window light, open fields and city rooftops. Every frame here is from a client session.
            </p>
          </div>
          <div className="edit-grid">
            {[
              ["pt-golden", "Woman backlit by golden hour sun"],
              ["pt-grad-rings", "Graduate framed by a tunnel of steel rings"],
              ["pt-daisy", "Young woman in glasses resting her chin on her hand by the water"],
              ["pt-family-trad", "Couple in Cameroonian toghu attire, studio portrait"],
              ["pt-ranch", "Maternity portrait in a cowboy hat along a white ranch fence"],
              ["pt-senior", "Graduate in pink holding her hands to her face"],
              ["pt-x1", "Expectant couple, studio maternity portrait"],
              ["pt-x2", "Birthday portrait under an arch of flowers"],
              ["pt-x3", "Maternity portrait in a bright white studio"],
              ["pt-x4", "Couple in traditional attire on a warm studio backdrop"],
              ["pt-x5", "Maternity portrait in denim on a white set"],
              ["pt-x6", "Woman in a white suit reclining on stone steps"],
            ].map(([n, a]) => (
              <figure key={n} className="ph zoom" data-reveal>
                <Photo name={n} alt={a} sizes="(max-width: 800px) 100vw, 55vw" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sect on-paper-2" aria-labelledby="pt-faq">
        <div className="wrap split">
          <div className="l">
            <Lines id="pt-faq" className="h2 sm" lines={["Good to", "know."]} />
            <figure className="ph r-34" data-reveal style={{ marginTop: 40, maxWidth: 360 }}>
              <Photo name="pt-red-cake" alt="Birthday portrait on pink with a heart-shaped cake" sizes="360px" />
            </figure>
          </div>
          <div className="r" data-reveal>
            <Faq
              items={[
                ["What is the difference between edited and retouched?", "Every photo you receive is edited: color, brightness and contrast fixed, cropped and straightened. Your 10 chosen images are also retouched by hand in Photoshop: skin, stray hairs, distractions, eyes and teeth."],
                ["Can I get more than 10 retouched images?", "Yes. Extra retouched images can be added and are quoted on request. The 10 in your package are always free."],
                ["Where do sessions happen?", "Anywhere in Dallas-Fort Worth you choose: a park, your home, a downtown street or a studio set. Tell us your idea in the booking notes."],
                ["How many people can be in a family session?", "Bring the whole family. If you are planning a large group, mention the number in your request so we plan the light and the location."],
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
