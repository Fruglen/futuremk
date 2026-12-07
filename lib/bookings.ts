import { promises as fs } from "node:fs";
import path from "node:path";

export type Booking = {
  service: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  notes: string;
};

export type StoredBooking = Booking & {
  id: string;
  created_at: string;
  email_status: string;
};

const NOTIFY_EMAIL = process.env.BOOKING_NOTIFY_EMAIL || "info@futuremk.com";
const DATA_FILE = path.join(process.cwd(), "data", "bookings.jsonl");

export function validateBooking(input: unknown): { ok: true; booking: Booking } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "Invalid request body." };
  const b = input as Record<string, unknown>;
  const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const booking: Booking = {
    service: str(b.service, 200),
    date: str(b.date, 100),
    time: str(b.time, 50),
    name: str(b.name, 200),
    email: str(b.email, 200),
    phone: str(b.phone, 60),
    location: str(b.location, 500),
    notes: str(b.notes, 4000),
  };
  if (!booking.service) return { ok: false, error: "Please choose a service." };
  if (!booking.date) return { ok: false, error: "Please pick a date." };
  if (!booking.time) return { ok: false, error: "Please pick a start time." };
  if (booking.name.length < 2) return { ok: false, error: "Please tell us your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) return { ok: false, error: "Please enter a valid email address." };
  if (booking.phone.replace(/\D/g, "").length < 7) return { ok: false, error: "Please enter a phone number." };
  return { ok: true, booking };
}

/* ---------- storage: Neon/Postgres when DATABASE_URL is set,
   otherwise a server-side JSONL store (local/dev + fallback) ---------- */

async function pgPool() {
  const { Pool } = await import("pg");
  return new Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
}

async function saveToPostgres(booking: Booking, emailStatus: string): Promise<string> {
  const pool = await pgPool();
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS fmk_bookings (
        id BIGSERIAL PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        service TEXT NOT NULL, date TEXT NOT NULL, time TEXT NOT NULL,
        name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
        location TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '',
        email_status TEXT NOT NULL DEFAULT ''
      )`);
    const res = await pool.query(
      `INSERT INTO fmk_bookings (service, date, time, name, email, phone, location, notes, email_status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id`,
      [booking.service, booking.date, booking.time, booking.name, booking.email, booking.phone, booking.location, booking.notes, emailStatus]
    );
    return String(res.rows[0].id);
  } finally {
    await pool.end();
  }
}

async function saveToFile(booking: Booking, emailStatus: string): Promise<string> {
  const record: StoredBooking = {
    ...booking,
    id: `local-${Date.now()}`,
    created_at: new Date().toISOString(),
    email_status: emailStatus,
  };
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.appendFile(DATA_FILE, JSON.stringify(record) + "\n", "utf8");
  return record.id;
}

export async function saveBooking(booking: Booking, emailStatus: string): Promise<{ id: string; store: string }> {
  if (process.env.DATABASE_URL) {
    try {
      const id = await saveToPostgres(booking, emailStatus);
      return { id, store: "postgres" };
    } catch (err) {
      console.error("fmk_bookings postgres save failed, falling back to file:", err);
    }
  }
  const id = await saveToFile(booking, emailStatus);
  return { id, store: "file" };
}

export async function listBookings(limit = 200): Promise<StoredBooking[]> {
  if (process.env.DATABASE_URL) {
    try {
      const pool = await pgPool();
      try {
        const res = await pool.query(
          `SELECT id, created_at, service, date, time, name, email, phone, location, notes, email_status
           FROM fmk_bookings ORDER BY id DESC LIMIT $1`, [limit]);
        return res.rows.map((r) => ({ ...r, id: String(r.id), created_at: new Date(r.created_at).toISOString() }));
      } finally {
        await pool.end();
      }
    } catch {
      /* table may not exist yet — fall through to file store */
    }
  }
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return raw.split("\n").filter(Boolean).map((l) => JSON.parse(l) as StoredBooking).reverse().slice(0, limit);
  } catch {
    return [];
  }
}

/* ---------- email: Resend when RESEND_API_KEY is set ---------- */

export async function sendBookingEmail(booking: Booking): Promise<string> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return "not-sent: RESEND_API_KEY is not set";
  const from = process.env.RESEND_FROM || "Future MK Photos <bookings@futuremk.com>";
  const subject = `New booking request — ${booking.service} — ${booking.date} at ${booking.time}`;
  const text = [
    `New booking request from the Future MK website`,
    ``,
    `Service:  ${booking.service}`,
    `Date:     ${booking.date}`,
    `Time:     ${booking.time}`,
    `Name:     ${booking.name}`,
    `Email:    ${booking.email}`,
    `Phone:    ${booking.phone}`,
    `Location: ${booking.location || "—"}`,
    `Notes:    ${booking.notes || "—"}`,
    ``,
    `Reply to this email to reach the client directly (reply-to is set to their address).`,
    `A request is not a confirmed booking — confirm the date and send the itemized quote.`,
  ].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [NOTIFY_EMAIL], reply_to: booking.email, subject, text }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return `failed: Resend HTTP ${res.status} ${body.slice(0, 160)}`;
    }
    const data = (await res.json().catch(() => ({}))) as { id?: string };
    return `sent (resend ${data.id || "ok"})`;
  } catch (err) {
    return `failed: ${err instanceof Error ? err.message : "network error"}`;
  }
}
