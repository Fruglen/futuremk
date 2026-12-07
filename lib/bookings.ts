import { promises as fs } from "node:fs";
import path from "node:path";
import { getService, isDateBookable, fmtDate, fmtTime, MINIS } from "@/lib/site";

export type Booking = {
  service: string; // service id
  serviceName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  name: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  teamSize: string;
  hours: string;
  notes: string;
};

export type StoredBooking = Booking & {
  id: string;
  created_at: string;
  email_status: string;
};

const NOTIFY_EMAIL = process.env.BOOKING_NOTIFY_EMAIL || "info@futuremk.com";
// Vercel functions can only write to /tmp. Durable storage there needs DATABASE_URL.
const DATA_FILE = process.env.VERCEL
  ? "/tmp/fmk-bookings.jsonl"
  : path.join(process.cwd(), "data", "bookings.jsonl");

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function validateBooking(input: unknown): Result<Booking> {
  if (!input || typeof input !== "object") return { ok: false, error: "Invalid request body." };
  const b = input as Record<string, unknown>;
  const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const service = getService(str(b.service, 40));
  if (!service) return { ok: false, error: "Please choose a service." };
  const booking: Booking = {
    service: service.id,
    serviceName: service.name,
    date: str(b.date, 10),
    time: str(b.time, 5),
    name: str(b.name, 200),
    email: str(b.email, 200),
    phone: str(b.phone, 60),
    company: str(b.company, 200),
    location: str(b.location, 500),
    teamSize: str(b.teamSize, 10),
    hours: str(b.hours, 10),
    notes: str(b.notes, 4000),
  };
  if (!isDateBookable(service, booking.date)) return { ok: false, error: "That date is not available for this service. Please pick another." };
  if (!service.times.includes(booking.time)) return { ok: false, error: "Please pick a start time." };
  if (booking.name.length < 2) return { ok: false, error: "Please tell us your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) return { ok: false, error: "Please enter a valid email address." };
  if (booking.phone.replace(/\D/g, "").length < 7) return { ok: false, error: "Please enter a phone number we can reach you on." };
  if (service.needsLocation && booking.location.length < 3) return { ok: false, error: `Please add the ${(service.locationLabel || "location").toLowerCase()}.` };
  if (service.extra === "team") {
    const n = Number(booking.teamSize);
    if (!Number.isFinite(n) || n < 1 || n > 1000) return { ok: false, error: "Please tell us how many people need headshots." };
  }
  if (service.extra === "hours" && !["4", "6", "8"].includes(booking.hours)) booking.hours = "4";
  return { ok: true, value: booking };
}

/* ---------------- storage ----------------
   Postgres (Neon) when DATABASE_URL is set. Otherwise a JSONL file
   (repo /data locally, /tmp on Vercel). Every booking is also written to the
   server log as one JSON line, so nothing is lost even on ephemeral storage. */

async function withPg<T>(fn: (q: (sql: string, params?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }>) => Promise<T>) {
  const { Pool } = await import("pg");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 2 });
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
    await pool.query(`ALTER TABLE fmk_bookings ADD COLUMN IF NOT EXISTS details JSONB`);
    return await fn((sql, params) => pool.query(sql, params as unknown[]) as unknown as Promise<{ rows: Record<string, unknown>[] }>);
  } finally {
    await pool.end();
  }
}

async function readFileStore(): Promise<StoredBooking[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return raw.split("\n").filter(Boolean).map((l) => JSON.parse(l) as StoredBooking);
  } catch {
    return [];
  }
}

export async function saveBooking(booking: Booking): Promise<{ id: string; store: string }> {
  const created_at = new Date().toISOString();
  console.log("FMK_BOOKING " + JSON.stringify({ ...booking, created_at }));
  if (process.env.DATABASE_URL) {
    try {
      const id = await withPg(async (q) => {
        const res = await q(
          `INSERT INTO fmk_bookings (service, date, time, name, email, phone, location, notes, email_status, details)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'pending',$9) RETURNING id`,
          [booking.service, booking.date, booking.time, booking.name, booking.email, booking.phone, booking.location, booking.notes, JSON.stringify(booking)]
        );
        return String(res.rows[0].id);
      });
      return { id, store: "postgres" };
    } catch (err) {
      console.error("FMK_BOOKING postgres save failed, using file store:", err);
    }
  }
  const record: StoredBooking = { ...booking, id: `bk-${Date.now().toString(36)}`, created_at, email_status: "pending" };
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.appendFile(DATA_FILE, JSON.stringify(record) + "\n", "utf8");
    return { id: record.id, store: process.env.VERCEL ? "ephemeral-file" : "file" };
  } catch (err) {
    console.error("FMK_BOOKING file save failed (booking is in the log line above):", err);
    return { id: record.id, store: "log-only" };
  }
}

export async function setEmailStatus(id: string, store: string, status: string) {
  console.log(`FMK_BOOKING_EMAIL ${id} ${status}`);
  if (store === "postgres") {
    try {
      await withPg((q) => q(`UPDATE fmk_bookings SET email_status=$1 WHERE id=$2`, [status, id]));
    } catch (err) {
      console.error("email status update failed", err);
    }
    return;
  }
  if (store === "file" || store === "ephemeral-file") {
    try {
      const all = await readFileStore();
      const next = all.map((b) => (b.id === id ? { ...b, email_status: status } : b));
      const tmp = DATA_FILE + ".tmp";
      await fs.writeFile(tmp, next.map((b) => JSON.stringify(b)).join("\n") + "\n", "utf8");
      await fs.rename(tmp, DATA_FILE);
    } catch (err) {
      console.error("email status update failed", err);
    }
  }
}

export async function listBookings(limit = 300): Promise<StoredBooking[]> {
  if (process.env.DATABASE_URL) {
    try {
      return await withPg(async (q) => {
        const res = await q(
          `SELECT id, created_at, service, date, time, name, email, phone, location, notes, email_status, details
           FROM fmk_bookings ORDER BY id DESC LIMIT $1`,
          [limit]
        );
        return res.rows.map((r) => {
          const details = (r.details as Partial<Booking>) || {};
          return {
            serviceName: String(r.service),
            company: "",
            teamSize: "",
            hours: "",
            ...details,
            service: String(r.service),
            date: String(r.date),
            time: String(r.time),
            name: String(r.name),
            email: String(r.email),
            phone: String(r.phone),
            location: String(r.location ?? ""),
            notes: String(r.notes ?? ""),
            id: String(r.id),
            created_at: new Date(r.created_at as string).toISOString(),
            email_status: String(r.email_status ?? ""),
          } as StoredBooking;
        });
      });
    } catch (err) {
      console.error("listBookings postgres failed", err);
    }
  }
  return (await readFileStore()).reverse().slice(0, limit);
}

/** Times already requested on a date (any service: one photographer). */
export async function takenTimes(date: string): Promise<{ times: string[]; minisCount: number }> {
  const all = await listBookings(1000);
  const same = all.filter((b) => b.date === date);
  return {
    times: Array.from(new Set(same.map((b) => b.time))),
    minisCount: same.filter((b) => b.service === "minis").length,
  };
}

export async function slotConflict(b: Booking): Promise<string | null> {
  const { times, minisCount } = await takenTimes(b.date);
  if (times.includes(b.time)) return "That time was just requested by someone else. Please pick another time.";
  if (b.service === "minis" && minisCount >= MINIS.maxFamilies) return "That mini session day is full. Please choose the overflow date.";
  return null;
}

/* ---------------- email ----------------
   1. Resend, when RESEND_API_KEY is set (preferred).
   2. Otherwise FormSubmit (formsubmit.co), the relay the previous futuremk.com
      booking form used for info@futuremk.com. No key needed; the first message
      to a new address asks the owner to click "Activate" once. */

function emailText(b: Booking, id: string) {
  const svc = getService(b.service);
  return [
    `New booking request from futuremk.com (ref ${id})`,
    ``,
    `Service:   ${b.serviceName}${svc ? ` (${svc.price})` : ""}`,
    `Date:      ${fmtDate(b.date)}`,
    `Time:      ${fmtTime(b.time)} (Central)`,
    b.teamSize ? `Team size: ${b.teamSize} people` : "",
    b.hours ? `Coverage:  ${b.hours} hours` : "",
    `Name:      ${b.name}`,
    b.company ? `Company:   ${b.company}` : "",
    `Email:     ${b.email}`,
    `Phone:     ${b.phone}`,
    `Location:  ${b.location || "not given"}`,
    `Notes:     ${b.notes || "none"}`,
    ``,
    `Reply to this email to reach the client directly.`,
    `This is a request, not a confirmed booking: confirm the date and send the written quote.`,
  ]
    .filter((l) => l !== "")
    .join("\n");
}

export async function sendBookingEmail(b: Booking, id: string): Promise<string> {
  const subject = `Booking request: ${b.serviceName}, ${fmtDate(b.date)} at ${fmtTime(b.time)}`;
  const text = emailText(b, id);
  const key = process.env.RESEND_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Future MK Photos <bookings@futuremk.com>",
          to: [NOTIFY_EMAIL],
          reply_to: b.email,
          subject,
          text,
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) {
        const data = (await res.json().catch(() => ({}))) as { id?: string };
        return `sent via resend ${data.id || ""}`.trim();
      }
      const body = await res.text().catch(() => "");
      console.error(`Resend failed ${res.status} ${body.slice(0, 200)}`);
    } catch (err) {
      console.error("Resend error", err);
    }
  }
  if (process.env.FORMSUBMIT_DISABLED === "1") return "not-sent: no mail relay configured";
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${NOTIFY_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://futuremk.com",
        Referer: "https://futuremk.com/book",
      },
      body: JSON.stringify({
        _subject: subject,
        _replyto: b.email,
        _template: "box",
        _captcha: "false",
        message: text,
        reference: id,
        service: b.serviceName,
        date: fmtDate(b.date),
        time: fmtTime(b.time),
        name: b.name,
        email: b.email,
        phone: b.phone,
      }),
      signal: AbortSignal.timeout(10000),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    if (res.ok && String(data.success) === "true") return "sent via formsubmit";
    return `relay-pending: formsubmit ${res.status} ${String(data.message || "").slice(0, 140)}`;
  } catch (err) {
    return `not-sent: ${err instanceof Error ? err.message : "network error"}`;
  }
}
