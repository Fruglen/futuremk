# Future MK Photos: futuremk.com

Next.js 15 (App Router, TypeScript) site for Future MK Photos, Richardson TX.
Push to `main` deploys to futuremk.com through the connected Vercel project.

## Pages
| Route | Hero signature effect |
| --- | --- |
| `/` | Before/After Hero (drag edited vs retouched headshot, 3D tilt) |
| `/headshots` | Particle Portrait (WebGL, three.js) |
| `/events` | Spiral Gallery (CSS 3D helix) |
| `/weddings` | Liquid Distortion (WebGL shader) |
| `/portraits` | 3D Parallax (layered depth) |
| `/christmas-minis` | Season Swap with snowfall (tap to swap scene) |
| `/book` | Halftone Hover (canvas dot field) + the booking flow |
| `/privacy`, `/terms` | Background Text + 3D Bend |
| `/admin/bookings?token=…` | Token-gated list of booking requests |

## Booking system
`/book` runs service → date → time → details → submit, entirely on-site.
`POST /api/bookings` validates against the same rules as the UI (`lib/site.ts`),
rejects double-booked slots (409), stores the request, then emails it to
info@futuremk.com. `GET /api/availability?date=YYYY-MM-DD` returns requested
times so the calendar greys them out.

Storage, in order: Postgres when `DATABASE_URL` is set (table `fmk_bookings`),
otherwise a JSONL file (`data/` locally, `/tmp` on Vercel, which is not durable).
Every booking is also written to the server log as a `FMK_BOOKING {…}` line.

Email, in order: Resend when `RESEND_API_KEY` is set; otherwise FormSubmit
(formsubmit.co) to info@futuremk.com. The email status is stored on the booking.

### Environment variables (Vercel)
- `RESEND_API_KEY`: booking emails via Resend (recommended).
- `RESEND_FROM`: optional sender, default `Future MK Photos <bookings@futuremk.com>` (domain must be verified in Resend).
- `BOOKING_NOTIFY_EMAIL`: optional, default `info@futuremk.com`.
- `DATABASE_URL`: Postgres/Neon for durable storage.
- `ADMIN_TOKEN`: protects `/admin/bookings` and `/api/admin/bookings`.
- `FORMSUBMIT_DISABLED=1`: turn off the FormSubmit fallback (used for local tests).

## Photos and binary assets
All photographs are Glen Fru's client work, from his Picflow galleries and
Instagram. Because the repo is pushed through a text-only sync, binaries live
in `assets-src/` as base64 (`img/`, `fonts/`, icons) and
`scripts/decode-assets.mjs` decodes them into `public/img/`, `app/fonts/` and
`app/icon.png` before every `dev` and `build` (npm pre-scripts). Pixel sizes
live in `lib/img-sizes.json`. To add a photo: resize it (long edge ≤ 1800px),
base64 it into `assets-src/img/<name>.jpg.b64`, add its size to the JSON.

## Develop
```bash
npm install
npm run dev
npm run build && npm start
```
