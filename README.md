# Future MK Photos — futuremk.com

The Future MK Photos website: a dynamic Next.js (App Router) app with a real
booking system. Cream/paper design (#f6f1e6) with a single accent (#ffc61a),
WebGL hero motion, and the full named-effect library from the redesign.

## Pages
- `/` — corporate home: Before/After hero, image accordion, exploded pricing, spiral gallery
- `/headshots` — team headshots with dither-resolve hero portrait
- `/weddings` — weddings with video-ribbon hero
- `/book` — booking: service picker, calendar, time slots → POST /api/bookings
- `/privacy`, `/terms`
- `/admin/bookings?token=…` — token-gated list of booking requests

## Booking system
`POST /api/bookings` validates the request, emails it to info@futuremk.com,
and stores it durably.

Environment variables (set in the Vercel project for production):
- `RESEND_API_KEY` — enables the booking email (Resend). Without it, bookings
  are still stored and marked "not-sent" in the admin view.
- `RESEND_FROM` — optional sender, e.g. `Future MK Photos <bookings@futuremk.com>`
- `BOOKING_NOTIFY_EMAIL` — optional, defaults to info@futuremk.com
- `DATABASE_URL` — optional Neon/Postgres URL; bookings go to the
  `fmk_bookings` table. Without it, a server-side JSONL store is used.
- `ADMIN_TOKEN` — protects /admin/bookings and /api/admin/bookings

## Assets
Photos live in `assets-src/` as base64 text (so the repo can carry them
through text-only tooling) and are decoded into `public/` by
`scripts/decode-assets.mjs` on every build (`prebuild`).

## Develop
```bash
npm install
npm run dev
npm run build && npm start
```
