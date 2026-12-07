import HeroCanvas from "@/components/HeroCanvas";

const ldOrg = {
  "@context": "https://schema.org",
  "@type": "Photographer",
  name: "Future MK Photos",
  url: "https://futuremk.com/",
  telephone: "+1-469-974-7444",
  email: "info@futuremk.com",
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: "Richardson", addressRegion: "TX", addressCountry: "US" },
  areaServed: "Dallas–Fort Worth, Texas",
  description: "Corporate team headshots, corporate event photography and film, and brand content in Dallas–Fort Worth. Retouching included free.",
};
const ldFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "What is the difference between edited and retouched?", acceptedAnswer: { "@type": "Answer", text: "Edited means every delivered photo is color corrected, balanced for brightness and contrast, straightened and cropped. Retouched means a photo is hand-finished in Photoshop: skin smoothed, blemish and stray hairs removed, teeth and eyes brightened, distractions taken out of the frame. At Future MK, retouching is included free on the named count in every package." } },
    { "@type": "Question", name: "How much space do you need for team headshots?", acceptedAnswer: { "@type": "Answer", text: "Tell us what space you have on the consultation call — a conference room or a clear corner of your office is the usual setup — and we plan the studio around it." } },
    { "@type": "Question", name: "How long does each person's headshot take?", acceptedAnswer: { "@type": "Answer", text: "Each person gets a short, guided slot, and we confirm exact timing for your headcount when we plan your day on the consultation call." } },
    { "@type": "Question", name: "How fast do we get our photos?", acceptedAnswer: { "@type": "Answer", text: "Your delivery window is confirmed in writing on your quote before you book, so the date is a promise, not a guess." } },
    { "@type": "Question", name: "Can you match our existing headshots for new hires?", acceptedAnswer: { "@type": "Answer", text: "Ask us about matching new-hire headshots to your current look on your consultation call, and we will plan the setup to match." } },
    { "@type": "Question", name: "What does the usage license cover?", acceptedAnswer: { "@type": "Answer", text: "Every commercial quote names its usage license as its own line: six months of web and social use. Paid advertising use is priced on top, openly, never buried." } },
    { "@type": "Question", name: "Do you travel outside Dallas–Fort Worth?", acceptedAnswer: { "@type": "Answer", text: "Yes. Travel is quoted up front in your proposal, never added later as a surprise line." } },
    { "@type": "Question", name: "How do we book?", acceptedAnswer: { "@type": "Answer", text: "Send a booking request on our booking page: pick your service, date and time, and we reply by email to confirm. Your quote separates the session fee, the per-person rate and the usage license as named lines — never one lump sum." } },
  ],
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldOrg) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFaq) }} />

      {/* ============ HERO — BEFORE/AFTER + WEBGL GOLD DUST ============ */}
      <section className="hero">
        <HeroCanvas />
        <div className="godrays" aria-hidden="true"></div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">Corporate photography · Dallas–Fort Worth</p>
            <h1 className="h-giant" style={{ marginTop: 22 }}>
              <span className="rl"><span>Your whole team&rsquo;s</span></span>
              <span className="rl"><span>headshots. At your</span></span>
              <span className="rl"><span>office. Retouched,</span></span>
              <span className="rl"><span><mark style={{ background: "var(--accent)", padding: "0 .12em" }}>free.</mark></span></span>
            </h1>
            <p className="lede">We bring the studio to you, anywhere in Dallas–Fort Worth. Every person gets one retouched headshot — and the retouching is included free. No per-image charges. Ever.</p>
            <div className="hero-cta">
              <a className="btn" href="/book">Book your date</a>
              <a className="btn ghost" href="#pricing">See team pricing</a>
            </div>
            <p className="hero-note"><strong>Session fee $595.</strong> Per-person rates drop as your team grows — the full card is published below.</p>
          </div>
          <div>
            <div className="ba" role="slider" tabIndex={0} aria-label="Before and after retouching comparison. Use arrow keys or drag to compare." aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}>
              <img src="/assets-redesign/img/hero-edited.jpg" alt="Corporate headshot with basic editing only: flat color, dull finish" width={1080} height={1280} />
              <img className="ba-after" src="/assets-redesign/img/hero-retouched.jpg" alt="The same corporate headshot fully retouched: polished skin, rich color, finished by hand" width={1080} height={1280} fetchPriority="high" />
              <span className="ba-tag before">Edited</span>
              <span className="ba-tag after">Retouched — included free</span>
              <div className="ba-handle" aria-hidden="true">
                <div className="ba-knob">
                  <svg viewBox="0 0 10 16"><path d="M9 1 3 8l6 7z" /></svg>
                  <svg viewBox="0 0 10 16"><path d="M1 1l6 7-6 7z" /></svg>
                </div>
              </div>
            </div>
            <p className="caption">Drag the handle. Left: edited. Right: retouched — the finish every Future MK headshot includes, free.</p>
          </div>
        </div>
        <div className="trust">
          <div className="wrap trust-in">
            <span>On-site at your office</span>
            <span>Richardson · Dallas–Fort Worth</span>
            <span>Retouching included free</span>
            <span>One retouched headshot per person</span>
          </div>
        </div>
      </section>

      {/* ============ THE WEDGE — EDITED VS RETOUCHED ============ */}
      <section className="sect" id="wedge">
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">The difference</p>
            <h2 className="h-big" style={{ marginTop: 16 }}>Edited is not<br />retouched.</h2>
            <svg className="brushline" viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true"><path pathLength={100} d="M8 17 C 130 7, 250 22, 380 12 S 545 8, 592 13" /></svg>
            <p className="lede">Most photography pricing hides this difference, then charges you for it per photo. Here it is in plain words.</p>
          </div>
          <div className="wedge-grid">
            <div className="defbox" data-reveal>
              <h3>Edited</h3>
              <p className="tagline">Standard on every photo we deliver.</p>
              <ul>
                <li>Color corrected</li>
                <li>Brightness and contrast balanced</li>
                <li>Straightened and cropped</li>
                <li>Delivered in your online gallery</li>
              </ul>
            </div>
            <div className="defbox ret" data-reveal>
              <h3>Retouched</h3>
              <p className="tagline">Hand-finished in Photoshop — included free on your named count.</p>
              <ul>
                <li>Skin smoothed, blemishes removed</li>
                <li>Stray hairs tidied away</li>
                <li>Teeth and eyes brightened</li>
                <li>Distractions removed from the frame</li>
              </ul>
            </div>
          </div>
          <p className="wedge-line">Most photographers charge $25–$100 per retouched photo.<br /><mark>We include it.</mark></p>
        </div>
      </section>

      {/* ============ THREE OFFERS — IMAGE ACCORDION ============ */}
      <section className="sect" id="offers" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">What we do for companies</p>
            <h2 className="h-big" style={{ marginTop: 16 }}>Three offers.<br />One crew.</h2>
          </div>
          <div className="accordion" role="group" aria-label="Corporate offers">
            <button className="acc-strip open" aria-expanded="true">
              <img src="/assets-redesign/img/strip-headshots.jpg" alt="Team member in a navy suit during a headshot session" loading="lazy" style={{ objectPosition: "center 15%" }} />
              <span className="acc-shade"></span>
              <span className="acc-vert">Team Headshots</span>
              <span className="acc-body">
                <h3>Team Headshots</h3>
                <p>A full studio set up in your conference room. Short guided slots, one consistent look across the whole team — priced by team size, published in full below.</p>
                <p className="acc-price"><b>Session $595</b> + per-person rate</p>
                <p style={{ marginTop: 12 }}><a href="/headshots">See the headshot page →</a></p>
              </span>
            </button>
            <button className="acc-strip" aria-expanded="false">
              <img src="/assets-redesign/img/strip-events.jpg" alt="Guests enjoying themselves at a company event" loading="lazy" />
              <span className="acc-shade"></span>
              <span className="acc-vert">Corporate Events</span>
              <span className="acc-body">
                <h3>Corporate Events</h3>
                <p>Conferences, company parties, launches. Photo and film coverage that makes the day useful long after it ends.</p>
                <p className="acc-price"><b>From $1,200</b> event film coverage</p>
                <p style={{ marginTop: 12 }}><a href="#events">See event rates →</a></p>
              </span>
            </button>
            <button className="acc-strip" aria-expanded="false">
              <img src="/assets-redesign/img/strip-content.jpg" alt="Brand portrait photographed on location in a Dallas venue" loading="lazy" />
              <span className="acc-shade"></span>
              <span className="acc-vert">Brand Content</span>
              <span className="acc-body">
                <h3>Brand Content</h3>
                <p>Content packages and media days: a library of photos and finished videos your team will actually post.</p>
                <p className="acc-price"><b>From $500</b> five finished videos</p>
                <p style={{ marginTop: 12 }}><a href="#events">See content rates →</a></p>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ============ PRICING — EXPLODED VIEW ============ */}
      <section className="sect" id="pricing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">Team headshot pricing</p>
            <h2 className="h-big" style={{ marginTop: 16 }}>The whole card.<br />Nothing hidden.</h2>
            <p className="lede">Scroll, and watch a session come apart into its pieces — then check the full published card underneath. Every number on this page is the number on your quote.</p>
          </div>
        </div>
        <div className="explode-stage">
          <div className="explode-sticky">
            <div className="wrap">
              <div className="explode-layers">
                <div className="xlayer"><span className="n">01</span><h3>Session fee</h3><p><b>$595</b> — setup, lighting, one backdrop, online gallery</p></div>
                <div className="xlayer"><span className="n">02</span><h3>Per-person rate</h3><p><b>From $165</b> — drops as your team grows</p></div>
                <div className="xlayer free"><span className="n">03</span><h3>One retouched headshot each</h3><p><b>Included free</b> — hand-finished, never metered per image</p></div>
                <div className="xlayer"><span className="n">04</span><h3>Online gallery</h3><p><b>Included</b> — files sized for LinkedIn, web &amp; Google profile</p></div>
                <div className="xlayer"><span className="n">05</span><h3>Usage license</h3><p><b>Named in every quote</b> — six months web &amp; social, its own line</p></div>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="price-table" data-reveal>
            <table>
              <thead><tr><th>Team size</th><th className="num">Per person</th><th className="num">Session + team total</th></tr></thead>
              <tbody>
                <tr><td>5 people</td><td className="num">$245</td><td className="num">$1,820</td></tr>
                <tr><td>10 people</td><td className="num">$215</td><td className="num">$2,745</td></tr>
                <tr><td>15 people</td><td className="num">$185</td><td className="num">$3,370</td></tr>
                <tr className="pop"><td>25 people<span className="pop-tag">Lowest per-person rate</span></td><td className="num">$165</td><td className="num">$4,720</td></tr>
                <tr><td>30+ people</td><td className="num">Custom</td><td className="num">Itemized quote</td></tr>
              </tbody>
            </table>
          </div>
          <div className="price-note">
            <p>Totals include the $595 session fee. One retouched headshot per person is included free; additional selected images are delivered edited. Every quote separates session fee, per-person rate and usage license — never one lump sum.</p>
            <a className="btn" href="/book">Request your date</a>
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">How it works</p>
            <h2 className="h-med" style={{ marginTop: 16 }}>One morning. Whole team done.</h2>
          </div>
          <div className="steps bend">
            <div className="step"><p className="n">Step 01</p><h3>Plan</h3><p>A short call: headcount, the look you want, and a schedule that fits your team&rsquo;s day.</p></div>
            <div className="step"><p className="n">Step 02</p><h3>We set up</h3><p>A full studio in your conference room or a corner of your office. Your team keeps working.</p></div>
            <div className="step"><p className="n">Step 03</p><h3>Shoot</h3><p>Short, guided slots for each person, with photos reviewed as we go — nobody waits around.</p></div>
            <div className="step"><p className="n">Step 04</p><h3>Deliver</h3><p>Your online gallery, files sized for LinkedIn, your website and your Google profile — planned backwards from where the photos will be used.</p></div>
          </div>
        </div>
      </section>

      {/* ============ 3D PARALLAX BAND ============ */}
      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="parallax-band">
            <div className="parallax-scene">
              <img className="plx-bg" src="/assets-redesign/img/parallax-bg.jpg" alt="" aria-hidden="true" loading="lazy" />
              <img className="plx-fg" src="/assets-redesign/img/parallax-fg.jpg" alt="Environmental portrait photographed outdoors in Dallas–Fort Worth" loading="lazy" />
              <div className="parallax-copy">
                <h3>Made to be used,<br />not just admired.</h3>
                <p>Every session is planned backwards from where the photos will live — and delivered in the sizes those places need.</p>
              </div>
            </div>
          </div>
          <p className="caption">Environmental portrait session — Dallas–Fort Worth. Move your cursor across the frame.</p>
        </div>
      </section>

      {/* ============ EVENTS + CONTENT (dark, liquid entry) ============ */}
      <section className="sect dark" id="events">
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">Corporate events + content</p>
            <h2 className="h-big" style={{ marginTop: 16 }}>The day, covered.<br />The content, done.</h2>
            <p className="lede">One crew for the event itself and everything you will post about it afterwards.</p>
          </div>
          <div className="liquid-box">
            <img src="/assets-redesign/img/liquid-events.jpg" alt="A proposal moment photographed during an evening event, candles lit" loading="lazy" />
            <p className="caption">Event coverage — Dallas–Fort Worth. Scroll, and the frame answers.</p>
          </div>
          <div className="rate-grid">
            <div className="rate" data-reveal>
              <h3>Event film</h3>
              <p className="amt">$1,200</p>
              <p>Four hours of coverage. Six hours $1,600 · eight hours $2,500. Finished film, edited and color graded.</p>
            </div>
            <div className="rate" data-reveal>
              <h3>Content package</h3>
              <p className="amt">$500</p>
              <p>Five finished videos for your channels, from $500. Additional videos $100 each.</p>
            </div>
            <div className="rate" data-reveal>
              <h3>Events, photographed</h3>
              <p className="amt" style={{ fontSize: 30, paddingTop: 12 }}>In your quote</p>
              <p>Still photography for conferences, company parties and launches — quoted with your film, or on its own.</p>
            </div>
          </div>
          <div className="bundle-line">
            <p>One booking can cover the whole day: <strong>your event on film, a headshot station for the team, and social clips cut from the same day.</strong> Bundle pricing is set on your consultation call — one plan, one flat, itemized quote.</p>
          </div>
          <div style={{ marginTop: 34 }}>
            <a className="btn" href="/book">Book your date</a>
          </div>
        </div>
      </section>

      {/* ============ PROOF — SPIRAL GALLERY / 100 FACES ============ */}
      <section className="sect" id="faces">
        <div className="wrap">
          <div className="spiral-stage">
            <div className="spiral-center">
              <p className="kicker" style={{ justifyContent: "center" }}>The project</p>
              <h2>100 Faces of<br />DFW Business</h2>
              <p>A Future MK portrait project: 100 Dallas–Fort Worth business owners, a free headshot at their own business, featured one by one. Tap a portrait.</p>
            </div>
            <div className="spiral-ring">
              <button className="spiral-item" data-title="100 Faces — the project" data-text="Every owner in the project gets a free 15-minute headshot session at their own business, one retouched headshot included free, and a featured post. Portraits shown here are from Future MK sessions; project features begin as owners are photographed."><img src="/assets-redesign/img/face-1.jpg" alt="Studio portrait from a Future MK session" loading="lazy" /></button>
              <button className="spiral-item" data-title="100 Faces — the project" data-text="The project exists for one reason: DFW owners deserve to be seen the way their customers should see them. Portraits shown here are from Future MK sessions; project features begin as owners are photographed."><img src="/assets-redesign/img/face-2.jpg" alt="Business portrait in a navy suit" loading="lazy" /></button>
              <button className="spiral-item" data-title="100 Faces — the project" data-text="One portrait each, photographed where the business actually happens. Portraits shown here are from Future MK sessions; project features begin as owners are photographed."><img src="/assets-redesign/img/face-3.jpg" alt="Senior portrait session photograph" loading="lazy" /></button>
              <button className="spiral-item" data-title="100 Faces — the project" data-text="Free for the owner alone: the session, one retouched headshot, and the feature. Portraits shown here are from Future MK sessions; project features begin as owners are photographed."><img src="/assets-redesign/img/face-4.jpg" alt="Portrait session photograph in a red dress" loading="lazy" /></button>
              <button className="spiral-item" data-title="100 Faces — the project" data-text="Environmental portraits count too — some owners are photographed in the places their work lives. Portraits shown here are from Future MK sessions; project features begin as owners are photographed."><img src="/assets-redesign/img/face-5.jpg" alt="Environmental portrait photographed outdoors" loading="lazy" /></button>
              <button className="spiral-item" data-title="100 Faces — the project" data-text="Want your business in the hundred? Book a consultation call and ask for the project. Portraits shown here are from Future MK sessions; project features begin as owners are photographed."><img src="/assets-redesign/img/face-6.jpg" alt="Portrait photographed on location in a Dallas venue" loading="lazy" /></button>
            </div>
            <div className="spiral-static" aria-hidden="true">
              <img src="/assets-redesign/img/face-1.jpg" alt="" loading="lazy" /><img src="/assets-redesign/img/face-2.jpg" alt="" loading="lazy" /><img src="/assets-redesign/img/face-3.jpg" alt="" loading="lazy" /><img src="/assets-redesign/img/face-4.jpg" alt="" loading="lazy" /><img src="/assets-redesign/img/face-5.jpg" alt="" loading="lazy" /><img src="/assets-redesign/img/face-6.jpg" alt="" loading="lazy" />
            </div>
          </div>
          <div className="spiral-card" role="status">
            <h3></h3><p></p>
          </div>
        </div>
      </section>

      {/* ============ WEDDINGS + PORTRAITS ============ */}
      <section className="sect" id="weddings" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="wed-grid">
            <div>
              <p className="kicker">Also — weddings &amp; portraits</p>
              <h2 className="h-big serif" style={{ marginTop: 16 }}>Weddings, told properly.</h2>
              <p className="lede" style={{ marginTop: 18 }}>Corporate work leads here now — but the weddings and portraits that built this studio are still booked, still cared for, and still finished by hand.</p>
              <ul className="wed-list">
                <li><span>Wedding photography — 40 retouched signature images included free</span><b>from $1,500</b></li>
                <li><span>Wedding film — premium collections quoted on consultation</span><b>from $2,000</b></li>
                <li><span>Portrait &amp; family sessions — 10 retouched images of your choice included free</span><b>$350</b></li>
              </ul>
              <div style={{ marginTop: 26, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <a className="btn" href="/book">Check your date</a>
                <a className="btn ghost" href="/weddings">See weddings</a>
              </div>
            </div>
            <div className="wed-imgs">
              <figure className="has-prism"><img src="/assets-redesign/img/wedding-1.jpg" alt="Bride and groom in naval dress whites sharing a kiss beside a classic car" loading="lazy" /><span className="prism" aria-hidden="true"></span></figure>
              <figure><img src="/assets-redesign/img/wedding-2.jpg" alt="Groomsmen in traditional dress standing together outdoors" loading="lazy" /></figure>
              <figure><img src="/assets-redesign/img/wedding-3.jpg" alt="Couple in traditional wedding dress sharing a kiss" loading="lazy" /></figure>
            </div>
          </div>
          <div className="port-row">
            <figure><img src="/assets-redesign/img/portrait-child.jpg" alt="Child's portrait in traditional dress, photographed in studio" loading="lazy" /><figcaption className="caption">Portrait sessions — by appointment.</figcaption></figure>
            <figure><img src="/assets-redesign/img/portrait-red.jpg" alt="Portrait of a woman in a red dress holding a birthday cake" loading="lazy" /><figcaption className="caption">Celebrations, photographed properly.</figcaption></figure>
            <figure><img src="/assets-redesign/img/portrait-senior.jpg" alt="Senior portrait against a dark studio backdrop" loading="lazy" /><figcaption className="caption">Senior portraits — studio or on location.</figcaption></figure>
          </div>
        </div>
      </section>

      {/* ============ ABOUT — PARTICLE PORTRAIT ============ */}
      <section className="sect" id="about" style={{ paddingTop: 0 }}>
        <div className="wrap about-grid">
          <div>
            <div className="particle-box">
              <img className="fallback" src="/assets-redesign/img/fmk-mark.jpg" alt="The Future MK Photos mark" loading="lazy" />
            </div>
            <p className="caption">The Future MK mark, in particles. Move your cursor across it.</p>
          </div>
          <div className="about-copy">
            <p className="kicker">About</p>
            <h2 className="h-big" style={{ marginTop: 16 }}>Trust is the product. Photos are the proof.</h2>
            <p>Future MK Photos is a <strong>photographer-led studio based in Richardson, Texas, operating since 2019</strong>, working across Dallas–Fort Worth. It is led by photographer <strong>Glen Fru</strong>.</p>
            <p>The studio&rsquo;s standard is simple: a session is planned backwards from where the photos will be used — your Google profile, your website, your team&rsquo;s LinkedIn — and priced in the open, in named lines, before anyone books.</p>
            <p>That is why the pricing is on this page, why retouching is included instead of metered, and why the first step is a conversation, not a checkout.</p>
            <div style={{ marginTop: 26 }}>
              <a className="btn" href="/book">Book your date</a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="sect" id="faq" style={{ paddingTop: 0 }}>
        <canvas className="heatmap" aria-hidden="true"></canvas>
        <div className="wrap">
          <div className="sect-head">
            <p className="kicker">Questions</p>
            <h2 className="h-med" style={{ marginTop: 16 }}>Asked before every booking.</h2>
          </div>
          <div className="faq">
            <details><summary>What is the difference between edited and retouched?</summary><div className="a">Edited means every delivered photo is color corrected, balanced for brightness and contrast, straightened and cropped. Retouched means a photo is hand-finished in Photoshop: skin smoothed, blemishes and stray hairs removed, teeth and eyes brightened, distractions taken out of the frame. At Future MK, retouching is included free on the named count in every package.</div></details>
            <details><summary>How much space do you need?</summary><div className="a">Tell us what space you have on the consultation call — a conference room or a clear corner of your office is the usual setup — and we plan the studio around it.</div></details>
            <details><summary>How long does each person take?</summary><div className="a">Each person gets a short, guided slot, and we confirm exact timing for your headcount when we plan your day on the consultation call.</div></details>
            <details><summary>How fast do we get our photos?</summary><div className="a">Your delivery window is confirmed in writing on your quote before you book, so the date is a promise, not a guess.</div></details>
            <details><summary>Can you match our existing headshots for new hires?</summary><div className="a">Ask us about matching new-hire headshots to your current look on your consultation call, and we will plan the setup to match.</div></details>
            <details><summary>What does the usage license cover?</summary><div className="a">Every commercial quote names its usage license as its own line: six months of web and social use. Paid advertising use is priced on top, openly — never buried in a lump sum.</div></details>
            <details><summary>Do you travel outside Dallas–Fort Worth?</summary><div className="a">Yes. Travel is quoted up front in your proposal, never added later as a surprise line.</div></details>
            <details><summary>How do we book?</summary><div className="a">Send a booking request on our <a href="/book">booking page</a>: pick your service, date and time, and we reply by email to confirm. Your quote separates the session fee, the per-person rate and the usage license as named lines — never one lump sum.</div></details>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="sect final-cta" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="h-big">Tell us your headcount and your date.</h2>
          <p>We come back with a plan for the day and a flat, itemized quote.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn venom" data-venom href="/book">Book your date<span className="tendril" aria-hidden="true"></span></a>
            <a className="btn ghost" href="tel:+14699747444">Call (469) 974-7444</a>
          </div>
        </div>
      </section>
    </main>
  );
}
