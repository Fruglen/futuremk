import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { HEADSHOTS_LD } from "@/lib/schema";
import Link from "next/link";
import ParticlePortrait from "@/components/heroes/ParticlePortrait";
import ExplodedView from "@/components/ExplodedView";
import TeamCalc from "@/components/TeamCalc";
import Lines from "@/components/Lines";
import Photo from "@/components/Photo";
import Arrow from "@/components/Arrow";
import Faq from "@/components/Faq";
import { HEADSHOT_SESSION_FEE, HEADSHOT_TIERS, STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Corporate Team Headshots at Your Office",
  description:
    "Team headshots photographed at your Dallas-Fort Worth office. $595 session fee, from $165 per person, one retouched headshot per person included free. Published pricing for 5 to 30+ people.",
  alternates: { canonical: "/headshots" },
  openGraph: { type: "website", siteName: "Future MK Photos", locale: "en_US", title: "Corporate Team Headshots, Retouched Free | Future MK Photos", url: "/headshots", images: ["/img/hs-white-suit.jpg"] },
};

const money = (n: number) => "$" + n.toLocaleString("en-US");

export default function Headshots() {
  return (
    <>
      <JsonLd data={HEADSHOTS_LD} />
      <section className="hero hero-hs" aria-labelledby="hs-title">
        <ParticlePortrait src="/img/face-2.jpg" alt="Corporate headshot of a man in a navy three-piece suit and glasses" />
        <div className="scrim-b" />
        <div className="wrap hero-inner">
          <Lines as="h1" id="hs-title" className="display" lines={["Headshots for", "the whole team."]} delay={200} />
          <div className="hs-facts" data-reveal style={{ ["--i" as string]: 3 }}>
            <span>
              <b>{money(HEADSHOT_SESSION_FEE)}</b> session fee
            </span>
            <span>
              From <b>$165</b> per person
            </span>
            <span>
              Retouching <b>free</b>
            </span>
            <span>At your office, anywhere in DFW</span>
          </div>
          <div className="hero-sub" data-reveal style={{ ["--i" as string]: 4 }}>
            <div className="btn-row">
              <Link href="/book?service=headshots#booking" className="btn">
                Book a headshot day <Arrow />
              </Link>
              <a href="#pricing" className="btn ghost">
                See team pricing
              </a>
            </div>
            <p className="hero-hint">
              <span className="dot" aria-hidden="true" /> <span className="hint-mouse">Move your cursor through the portrait</span><span className="hint-touch">Tap or drag across the portrait</span>
            </p>
          </div>
        </div>
      </section>

      {/* WHAT'S IN THE DAY: exploded view */}
      <section className="sect on-paper-2" aria-labelledby="xv-title" style={{ paddingBottom: 0 }}>
        <div className="wrap sect-head" style={{ marginBottom: 0 }}>
          <Lines id="xv-title" lines={["One price,", "five parts."]} />
          <p className="lede" data-reveal>
            Scroll to take a headshot day apart. Everything below is in the session fee or the per-person rate. Nothing is added later.
          </p>
        </div>
        <ExplodedView
          photo="hs-navy-full"
          alt="Full-length corporate portrait in a navy suit against a light studio backdrop"
          title="Team headshot day"
          parts={[
            { title: "Setup and lighting", text: "We build a lit set in your conference room or office corner.", x: -27, y: -24 },
            { title: "One backdrop", text: "One clean backdrop, the same behind every person.", x: 27, y: -26 },
            { title: "Retouched, free", text: "One retouched headshot per person, finished by hand.", x: -30, y: 4 },
            { title: "Online gallery", text: "Every person picks their frame from a private gallery.", x: 30, y: 6 },
            { title: "Extras, edited", text: "Any other frames you select are delivered edited.", x: 0, y: 34 },
          ]}
        />
      </section>

      {/* PRICING */}
      <section className="sect" id="pricing" aria-labelledby="pricing-title">
        <div className="wrap split">
          <div className="l">
            <Lines id="pricing-title" className="h2 sm" lines={["Bigger team,", "lower rate."]} />
            <p className="lede" data-reveal style={{ margin: "28px 0 40px" }}>
              A {money(HEADSHOT_SESSION_FEE)} session fee, then a per-person rate that drops as your team grows.
            </p>
            <table className="price-table" data-reveal>
              <caption className="small" style={{ captionSide: "bottom", textAlign: "left", paddingTop: 14 }}>
                Totals include the {money(HEADSHOT_SESSION_FEE)} session fee.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Team size</th>
                  <th scope="col" className="num">
                    Per person
                  </th>
                  <th scope="col" className="num">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {HEADSHOT_TIERS.map((t) => (
                  <tr key={t.people}>
                    <td>{t.people} people</td>
                    <td className="num">{money(t.per)}</td>
                    <td className="num">{money(HEADSHOT_SESSION_FEE + t.per * t.people)}</td>
                  </tr>
                ))}
                <tr>
                  <td>30 or more</td>
                  <td className="num">Custom</td>
                  <td className="num">Custom quote</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="r" data-reveal>
            <TeamCalc />
          </div>
        </div>
      </section>

      {/* WALL OF FACES */}
      <section className="sect on-night" aria-labelledby="wall-title">
        <div className="wrap">
          <div className="sect-head">
            <Lines id="wall-title" lines={["Same light,", "every face."]} />
            <p className="lede" data-reveal>
              A team page only looks like a team when every headshot matches. One set, one light, one crop, from the first person to the last.
            </p>
          </div>
          <div className="face-wall" data-stagger>
            <figure className="ph tall zoom" data-reveal>
              <Photo name="hs-white-suit" alt="Man in a white pinstripe double-breasted suit" sizes="(max-width: 900px) 50vw, 33vw" />
            </figure>
            <figure className="ph zoom" data-reveal>
              <Photo name="face-1" alt="Bearded man in a navy jacket and burgundy tie" sizes="(max-width: 900px) 50vw, 16vw" />
            </figure>
            <figure className="ph zoom" data-reveal>
              <Photo name="face-6" alt="Woman with long braids, outdoor portrait" sizes="(max-width: 900px) 50vw, 16vw" />
            </figure>
            <figure className="ph tall zoom" data-reveal>
              <Photo name="hs-pink-suit" alt="Man in a raspberry blazer holding a football" sizes="(max-width: 900px) 50vw, 33vw" />
            </figure>
            <figure className="ph zoom" data-reveal>
              <Photo name="face-5" alt="Man in sunglasses and a cardigan, outdoor portrait" sizes="(max-width: 900px) 50vw, 16vw" />
            </figure>
            <figure className="ph zoom" data-reveal>
              <Photo name="face-2" alt="Man in a three-piece navy suit and glasses" sizes="(max-width: 900px) 50vw, 16vw" />
            </figure>
            <figure className="ph wide zoom" data-reveal>
              <Photo name="hs-team-medical" alt="Two clinic staff in scrubs and a white coat" sizes="(max-width: 900px) 100vw, 33vw" />
            </figure>
            <figure className="ph wide zoom" data-reveal>
              <Photo name="ct-smoke" alt="Studio portrait of a man exhaling a cloud of smoke" sizes="(max-width: 900px) 100vw, 33vw" />
            </figure>
          </div>
        </div>
      </section>

      {/* HOW THE DAY RUNS */}
      <section className="sect" aria-labelledby="run-title">
        <div className="wrap split">
          <div className="l">
            <Lines id="run-title" className="h2 sm" lines={["How the day", "runs."]} />
            <figure className="ph r-45 zoom" data-reveal style={{ marginTop: 48, maxWidth: 420 }}>
              <Photo name="hs-edited" alt="Seated corporate portrait in a navy suit" sizes="(max-width: 900px) 90vw, 30vw" />
            </figure>
          </div>
          <ol className="steps-list r" data-stagger>
            <li data-reveal>
              <h3 className="h3">Book the day</h3>
              <p>Pick a weekday and a start time on the booking page. Tell us your team size and office address. Glen confirms by email with a written quote.</p>
            </li>
            <li data-reveal>
              <h3 className="h3">We set up</h3>
              <p>We arrive before your first person, build the light and the backdrop, and test it so the first frame looks like the last.</p>
            </li>
            <li data-reveal>
              <h3 className="h3">Each person steps in</h3>
              <p>Short sessions, one at a time, with direction on posture and expression. Nobody has to know how to pose.</p>
            </li>
            <li data-reveal>
              <h3 className="h3">Pick and retouch</h3>
              <p>Everyone chooses their frame in the online gallery. Each chosen headshot is retouched by hand, included in your price.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sect on-paper-2" aria-labelledby="faq-title">
        <div className="wrap split">
          <div className="l">
            <Lines id="faq-title" className="h2 sm" lines={["Questions", "teams ask."]} />
            <p className="body" data-reveal style={{ marginTop: 28 }}>
              Anything else: <a className="link" href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a> or <a className="link" href={STUDIO.phoneHref}>{STUDIO.phone}</a>.
            </p>
          </div>
          <div className="r" data-reveal>
            <Faq
              items={[
                ["Do you come to our office?", "Yes. Headshot days are photographed at your office anywhere in Dallas-Fort Worth. All we need is a quiet room or corner with a little space for the lights."],
                ["What does the $595 session fee cover?", "Setup, lighting, one backdrop and the online gallery. The per-person rate then covers each person's session and their retouched headshot."],
                ["Is retouching really included?", "Yes. One retouched headshot per person is included free. Any additional frames you select are delivered edited. More retouched frames can be quoted on request."],
                ["What if our team is 30 people or more?", "Teams of 30 or more get a custom quote. Book a planning call or a headshot day and tell us your headcount."],
                ["Can people who miss the day get photographed later?", "Tell us when you book and we will plan for it in your quote, so latecomers match the rest of the team."],
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
