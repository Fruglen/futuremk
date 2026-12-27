import type { Metadata } from "next";
import Link from "next/link";
import HeroSlides, { type HeroSlide } from "@/components/heroes/HeroSlides";
import Lines from "@/components/Lines";
import Photo, { photoSize } from "@/components/Photo";
import TeamCalc from "@/components/TeamCalc";
import Accordion from "@/components/Accordion";
import Arrow from "@/components/Arrow";
import { STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Team headshots at your office anywhere in Dallas-Fort Worth, with published pricing and free retouching. Plus events, weddings and portraits. Richardson, TX.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Future MK Photos", locale: "en_US", url: "/", images: ["/img/og.jpg"] },
};

const HERO_SLIDES: HeroSlide[] = [
  { photo: "hs-pink-suit", alt: "Man in a red blazer holding a football outdoors", label: "Headshots", href: "/headshots" },
  { photo: "ev-leo", alt: "Man in a white suit at a birthday celebration with silver balloons", label: "Events", href: "/events" },
  { photo: "wd-city-couple", alt: "Couple in matching black and orange traditional wedding attire", label: "Weddings", href: "/weddings" },
  { photo: "pt-arlette", alt: "Woman in a black tulle gown seated against a gold studio backdrop", label: "Portraits", href: "/portraits" },
  { photo: "ct-night", alt: "Woman in a black gown on a rooftop above the city at night", label: "Brand content", href: "/events#content" },
  { photo: "pt-lilac", alt: "Graduate in a lilac dress seated in a cream studio set", label: "Graduation", href: "/portraits" },
];


export default function Home() {
  return (
    <>
      {/* HERO: Before/After */}
      <section className="hero hero-home" aria-labelledby="home-title">
        <div className="wrap hero-inner home-grid">
          <div className="home-copy">
            <Lines as="h1" id="home-title" className="display" lines={["The face of", "your company."]} delay={150} />
            <p className="lede home-lede" data-reveal style={{ ["--i" as string]: 3 }}>
              Team headshots photographed at your office anywhere in {STUDIO.area}. Each person gets a headshot retouched by hand, and the retouching is free.
            </p>
            <div className="btn-row" data-reveal style={{ ["--i" as string]: 4 }}>
              <Link href="/book?service=headshots#booking" className="btn">
                Book a headshot day <Arrow />
              </Link>
              <Link href="/headshots#pricing" className="btn ghost">
                Team pricing
              </Link>
            </div>
          </div>
          <div className="home-ba" data-reveal style={{ ["--i" as string]: 2 }}>
            <HeroSlides
              before="/img/hs-edited.jpg"
              after="/img/hs-retouched.jpg"
              baAlt="Corporate headshot of a man in a navy suit and burgundy tie"
              w={photoSize("hs-edited")[0]}
              h={photoSize("hs-edited")[1]}
              slides={HERO_SLIDES}
            />
          </div>
        </div>
      </section>

      {/* WE COME TO YOU */}
      <section className="sect" aria-labelledby="onsite-title">
        <div className="wrap split onsite">
          <div className="l-wide onsite-pic">
            <figure className="ph r-32 zoom" data-reveal>
              <Photo name="hs-team-medical" alt="Two clinic staff photographed together for their practice's team page" sizes="(max-width: 900px) 100vw, 58vw" />
            </figure>
          </div>
          <div className="r-narrow onsite-copy" data-stagger>
            <Lines id="onsite-title" className="h2 sm" lines={["The studio", "comes to you."]} />
            <p className="body" data-reveal>
              We set up lights and a backdrop in a conference room or a quiet corner of your office. Your people step away from their desks for a few minutes each, and the whole team comes out matching: same light, same background, same crop.
            </p>
            <p className="body" data-reveal>
              The $595 session fee covers the setup, lighting, one backdrop and the online gallery. Each person then picks their best frame and gets it retouched, free.
            </p>
            <Link href="/headshots" className="link" data-reveal>
              How a headshot day runs
            </Link>
          </div>
        </div>
      </section>

      {/* LIVE THING: price calculator */}
      <section className="sect on-night" aria-labelledby="calc-title" id="price">
        <div className="wrap split">
          <div className="l">
            <Lines id="calc-title" className="h2 sm" lines={["Your price,", "before you call."]} />
            <p className="lede" data-reveal style={{ marginTop: 32 }}>
              Slide to your team size. These are the same numbers that go on your quote, and the per-person rate drops as the team grows.
            </p>
            <div className="faces" data-reveal aria-hidden="true">
              {["face-1", "face-2", "face-6", "face-5", "face-4"].map((f) => (
                <div className="ph r-11" key={f}>
                  <Photo name={f} alt="" sizes="120px" />
                </div>
              ))}
            </div>
          </div>
          <div className="r" data-reveal>
            <TeamCalc tone="night" />
          </div>
        </div>
      </section>

      {/* WHAT WE SHOOT: image accordion */}
      <section className="sect" aria-labelledby="work-title">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="work-title" lines={["What we shoot"]} />
            <p className="lede" data-reveal>
              Corporate work leads. We still photograph weddings, families and the big birthdays, with the same care.
            </p>
          </div>
          <div data-reveal>
            <Accordion
              strips={[
                { name: "Headshots", photo: "hs-white-suit", alt: "Man in a white double-breasted suit, studio portrait", href: "/headshots", note: "At your office. Retouching free." },
                { name: "Events", photo: "ev-convention", alt: "Guest at the BCA-USA annual convention", href: "/events", note: "Conventions, galas, launches, team days." },
                { name: "Content", photo: "ct-clothing", alt: "Model in a cream tracksuit for a clothing brand shoot", href: "/events#content", note: "Five finished videos from $500." },
                { name: "Weddings", photo: "wd-staircase", alt: "Bride and groom on a grand staircase", href: "/weddings", note: "Photo from $1,500. Film from $2,000." },
                { name: "Portraits", photo: "pt-flower-maternity", alt: "Maternity portrait in front of a giant white flower", href: "/portraits", note: "One session, $350." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* EDITED VS RETOUCHED */}
      <section className="sect on-paper-2" aria-labelledby="ret-title">
        <div className="wrap ret">
          <div className="ret-head">
            <Lines id="ret-title" lines={["Edited is not", "retouched."]} />
          </div>
          <div className="ret-cols" data-stagger>
            <div data-reveal>
              <h3 className="h3">Edited</h3>
              <p>Every photo you receive. Color, brightness and contrast corrected, cropped and straightened. Clean, consistent, finished.</p>
            </div>
            <div data-reveal>
              <h3 className="h3">Retouched</h3>
              <p>Your best frames, finished one by one in Photoshop. Skin smoothed, stray hairs and blemishes cleaned, distractions removed, eyes and teeth brightened.</p>
            </div>
            <div data-reveal>
              <h3 className="h3">Included free</h3>
              <p>Many photographers charge per retouched photo. Every package names its retouched count, and that count costs nothing extra.</p>
            </div>
          </div>
          <div className="ret-pics" data-reveal>
            <figure className="ph r-45">
              <Photo name="face-3" alt="Close portrait of a graduate covering her smile" sizes="(max-width: 900px) 50vw, 24vw" />
            </figure>
            <figure className="ph r-45">
              <Photo name="face-4" alt="Studio portrait of a young woman in a black satin dress" sizes="(max-width: 900px) 50vw, 24vw" />
            </figure>
          </div>
        </div>
      </section>

      {/* CHRISTMAS MINIS */}
      <section className="sect on-accent minis-band" aria-labelledby="minis-title">
        <div className="wrap split">
          <div className="l-wide">
            <Lines id="minis-title" lines={["Christmas minis,", "Saturday Dec 12."]} />
            <p className="lede" data-reveal style={{ marginTop: 28 }}>
              Fifteen minutes at Prairie Creek Park in Richardson, 2:00 to 5:00 PM. $200 per family, seven families only. Your gallery arrives by Dec 20.
            </p>
            <div className="btn-row" data-reveal style={{ marginTop: 32 }}>
              <Link href="/book?service=minis#booking" className="btn">
                Claim a slot <Arrow />
              </Link>
              <Link href="/christmas-minis" className="link" style={{ alignSelf: "center" }}>
                Mini session details
              </Link>
            </div>
          </div>
          <div className="r-narrow" data-reveal>
            <figure className="ph r-45 zoom">
              <Photo name="xm-formal" alt="Family of five in formal Christmas wear on a sofa" sizes="(max-width: 900px) 100vw, 30vw" />
            </figure>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sect" aria-labelledby="about-title">
        <div className="wrap about">
          <div className="about-pics" data-reveal>
            <figure className="ph r-34">
              <Photo name="ev-sorority" alt="Large sorority group posed on a staircase" sizes="(max-width: 900px) 60vw, 26vw" />
            </figure>
            <figure className="ph r-34 about-pic-2">
              <Photo name="hs-navy-full" alt="Full-length corporate portrait in a navy suit" sizes="(max-width: 900px) 40vw, 18vw" />
            </figure>
          </div>
          <div className="about-copy" data-stagger>
            <Lines id="about-title" className="h2 sm" lines={["Richardson,", "since 2019."]} />
            <p className="lede" data-reveal>
              Future MK Photos is led by Glen Fru. Over 100 client galleries later, the job has not changed: show up planned, light people well, deliver on time.
            </p>
            <p className="body" data-reveal>
              Corporate work leads: offices, conventions and brand shoots across Dallas-Fort Worth. We still photograph weddings, graduations, milestone birthdays and families who want one good photo on the wall.
            </p>
            <div className="btn-row" data-reveal>
              <a className="link" href={STUDIO.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {STUDIO.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
