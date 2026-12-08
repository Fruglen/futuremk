# futuremk.com rebuild: build report

Built Dec 7, 2026 by Claude (Claude Code) from `CLAUDE-REBUILD-BRIEF.md` and `DESIGN-EFFECTS-REFERENCE.md`.
Stack: Next.js 15 App Router + TypeScript, three.js, GSAP ScrollTrigger, Lenis. Committed to `main`; see "Push status" below.

## Design direction
- Photography first. Dark "night" fields (#0f0e0c) carry the photographs in every hero; cream paper (#f4efe4) carries the reading sections; the approved yellow (#ffc61a) appears on actions only, plus one full yellow band (Christmas minis).
- One type family: Archivo variable, self-hosted. Display set ultra-condensed (wdth 64, weight 850, uppercase) at up to ~210px; text at normal width. Every headline is two lines by design.
- One named signature effect per hero; every other section stays quiet: staggered line-by-line headline reveals, section entrances, scroll drift on photos, hover zooms, button fills. Film grain over the whole site as the analog texture.
- Real photos only: 72 photographs of Glen's client work, pulled from his Picflow galleries (cover images at up to 2400px) and the photos already staged for this project. wedding-4.jpg is not used; no Thanksgiving set is used; no stock, no AI imagery.
- Copy contains no em dashes (Glen's standing rule). All prices come from the Dec 6 packages sheet.

## Pages, one by one

| Page | Hero signature effect | What else is on it |
| --- | --- | --- |
| **Home** `/` | **Before/After Hero**: draggable divider between the edited and the retouched frame of the same corporate headshot. Sweeps on its own on load, then follows drag, touch or arrow keys; the frame tilts toward the cursor in 3D. | "The studio comes to you" on-site story; live **team price calculator** (slide team size, read the real per-person rate, session fee and total, then book that exact headshot day); **Image Accordion** of the five services; Edited vs Retouched explainer; Christmas minis band; About (Richardson, since 2019, led by Glen Fru). |
| **Headshots** `/headshots` | **Particle Portrait** (WebGL, three.js): a real headshot sampled into ~20k 3D points that fly in from a cloud and assemble the face; the cursor pushes points aside; scrolling dissolves the face back into the cloud. | **Exploded View** (scroll-pinned): the headshot-day package breaks apart into five labeled parts and reassembles; pricing table (5/10/15/25/30+) with the calculator; "Same light, every face" wall; how the day runs; FAQ. |
| **Events & Content** `/events` | **Spiral Gallery**: 16 event photographs orbit the headline on a 3D helix; turns on its own, the cursor tilts it, scrolling winds it faster. | What we cover; event video tiers ($1,200 / $1,600 / $2,500, each links into booking with hours preselected); brand content (5 videos from $500, extras $100); editorial gallery; FAQ. |
| **Weddings** `/weddings` | **Liquid Distortion** (WebGL shader): wedding photos melt into each other through a flowing displacement every ~5s; the cursor leaves a ripple wake; scrolling melts the picture further. | Photo from $1,500 / Film from $2,000 offer cards; editorial gallery (white weddings + traditional marriages); 40-retouched-free explainer; FAQ. |
| **Portraits** `/portraits` | **3D Parallax**: eight portraits hang at different depths; the cursor moves the camera through them (auto-drift on touch), scrolling pulls the layers apart. | $350 session details; eight session types (each links to booking); gallery; FAQ. |
| **Christmas minis** `/christmas-minis` | **Season Swap** (touch-native): every tap swaps to another real Christmas family shoot with a burst of snow; snow falls continuously and drifts with the cursor. | All live-offer facts (Sat Dec 12, Prairie Creek Park, 2:00 to 5:00 PM, 15 min, $200, 7 families, overflow Dec 19, gallery by Dec 20, 5 retouched free); FAQ. |
| **Booking** `/book` | **Halftone Hover**: a studio portrait redrawn as a field of dots the cursor pushes aside and that spring back. | The full booking flow (below). |
| **Privacy** / **Terms** | **Background Text + 3D Bend**: one oversized outlined word behind the hero bends through 3D with cursor and scroll. | Plain-language policy and terms. |
| 404 | Shared hero shell. | Links home and to booking. |

Also: sitemap.xml, robots.txt, JSON-LD (ProfessionalService), per-page metadata and canonical URLs, redirects from old static URLs (`/index.html`, `/book.html`, `/services/*`, `/quote/*`, `/blog/*`). The old static archive (`site/`, which contained a Calendly link) was removed. Binary assets (photos, fonts, icons) are stored as base64 in `assets-src/` and decoded by `npm run build`'s prebuild step, so the repo survives the text-only push sync. **No Calendly or cal.com link exists anywhere in the app** (verified by grep of every rendered page).

## Booking system
- Flow: service → calendar date → time slot → details → submit → confirmation (reference number, estimate for headshots, "Add to calendar" .ics, phone link).
- Seven services with their own rules (`lib/site.ts`): team headshots (weekdays, 8 AM to 3 PM starts, team size and office address required, live estimate), corporate event (hours 4/6/8), brand content, wedding, portrait/family, Christmas mini (only Dec 12 and Dec 19, 2:00 to 4:45 PM in 15-minute slots, 7 families max per day), and a free planning call (the on-site replacement for the old Calendly call).
- Every CTA on the site deep-links into the flow with the service preselected (`/book?service=headshots&team=12#booking` etc.).
- Server (`/api/bookings`) re-validates everything the UI checks, rejects a slot that is already requested (409, the UI reloads times and sends the visitor back to pick another), has a honeypot, **stores first, then emails**, and records the email status on the booking. `/api/availability` feeds taken times to the calendar. `/admin/bookings?token=ADMIN_TOKEN` lists requests.
- Storage: Postgres when `DATABASE_URL` is set; otherwise a file store. Every booking is also written to the server log as one `FMK_BOOKING {…}` line, so nothing is lost.
- Email to info@futuremk.com: Resend when `RESEND_API_KEY` is set; otherwise FormSubmit (formsubmit.co, the relay the old site's form used). If neither delivers, the booking is still stored and flagged, and the confirmation screen offers the visitor a one-tap mailto copy to info@futuremk.com.

## How it was tested
- `npm run build` (production build with type check) passes from a clean checkout: prebuild decodes 76 assets, 16 routes generated. Production server smoke-tested after the clean build (pages, images, icon, sitemap, APIs all 200).
- API, with curl against the production server locally: GET health; invalid date (past/today) rejected 422; valid headshot booking stored; same date+time for another service rejected 409; availability returns the taken time; minis on Dec 12 accepted; minis on a non-minis date rejected; headshots on a Saturday rejected; honeypot submission accepted silently and not stored; admin API returns the stored bookings with the token and 401 without it.
- UI end to end in headless Chromium (Playwright): (1) desktop 1440px, `/book?service=headshots&team=12`, picked a weekday and time, submitted empty to confirm 4 field errors, filled details, saw the $3,175 estimate ($595 + 12 × $215), submitted, got the confirmation with reference; (2) phone 390px, started from the service picker (Portrait or family), date, time, details, confirmation; (3) desktop Christmas minis on Dec 12 at 2:15 PM, confirmation. No page errors in any run.
- Every page rendered and screenshotted at 1440×900 and 390×844 (heroes and full pages), including the WebGL heroes; every internal link on every page crawled (28 unique, all 200); old URLs verified to redirect; 404 page verified.
- Local tests ran with `FORMSUBMIT_DISABLED=1` so no test email was sent to Glen's inbox.

## The one blocker that needs the site owner
**Booking email delivery: add `RESEND_API_KEY` (and ideally `DATABASE_URL`) in the Vercel project settings.**
No Resend key exists in the workspace, and during this build formsubmit.co, the no-key fallback relay, was returning HTTP 521 (its server down), so right now a booking on the live site is saved and logged but may not reach info@futuremk.com by email. On Vercel without `DATABASE_URL` the file store lives in `/tmp`, which does not survive restarts (the Vercel function log still keeps every booking as a `FMK_BOOKING` line). Fix, about 5 minutes:
1. Resend: create an API key, verify futuremk.com as a sending domain (or set `RESEND_FROM` to a verified sender), add `RESEND_API_KEY` in Vercel → Settings → Environment Variables.
2. Optional but recommended: add a free Neon Postgres `DATABASE_URL` so bookings are stored durably and the admin view keeps history.
3. Set `ADMIN_TOKEN` to view requests at `/admin/bookings?token=…`. Redeploy.
If FormSubmit comes back online, its first message to info@futuremk.com asks Glen to click "Activate" once.

## Push status
The commit is on local `main` in `~/workspace/futuremk-claude-build`, but `git push origin main` failed from this session: there are no GitHub credentials on this machine (no `gh` login, no credential helper), so GitHub refused the push. Per the brief, Muse handles the push. Run the GitHub snapshot sync from `~/workspace/futuremk-claude-build` (same path set as the last sync, text files only; the photos are base64 under `assets-src/`), or run `git push origin main` from any machine with access to Fruglen/futuremk. Vercel then deploys futuremk.com automatically.

## Photo update (Dec 8, 2026)

Every photo now comes from Glen's own Picflow galleries (glenfru.picflow.com, public galleries only), at full quality.

- **How it works:** `lib/photo-manifest.json` lists each site photo with its Picflow asset, an optional crop box and the output size. `scripts/fetch-photos.mjs` runs before every build (after `decode-assets.mjs`), downloads each photo from Picflow's CDN, crops and resizes it with sharp, and writes it to `public/img/`. If any download fails the build stops, so the last good deployment stays live.
- **Broken photos replaced (31):** each slot now shows a real photo from the matching gallery; alt text updated where the photo changed.
- **Low-res copies upgraded (33):** the site's 1800px and Instagram-sized copies were matched to their originals and replaced at 2400px (or 1600px for cropped headshots), keeping the same framing.
- **Kept as they were (6):** face-4, face-5, face-6, pt-red-cake, wd-kiss and wd-navy are not in any public gallery, so the existing files stay.
- **Added (18):** six more photos in each "From the galleries" grid on Weddings, Portraits and Events, using the grid's existing six-item rhythm.
- New picks avoid photos where a young child's face is clearly identifiable.
