"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BOOKING_SERVICES,
  type BookingService,
  getService,
  isDateBookable,
  todayCT,
  fmtDate,
  fmtTime,
  headshotRate,
  HEADSHOT_SESSION_FEE,
  MINIS,
  STUDIO,
} from "@/lib/site";
import Arrow from "./Arrow";
import { getLenis } from "./Motion";

function scrollToY(top: number) {
  const l = getLenis();
  if (l) l.scrollTo(top, { duration: 0.9 });
  else window.scrollTo({ top, behavior: "smooth" });
}

type Step = 0 | 1 | 2 | 3;
const STEPS = ["Service", "Date", "Time", "Your details"];

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

type Details = {
  name: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  teamSize: string;
  hours: string;
  notes: string;
  website: string; // honeypot
};

export default function BookingFlow() {
  const params = useSearchParams();
  const today = useMemo(() => todayCT(), []);
  const [step, setStep] = useState<Step>(0);
  const [svc, setSvc] = useState<BookingService | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [taken, setTaken] = useState<string[]>([]);
  const [minisCount, setMinisCount] = useState(0);
  const [loadingTimes, setLoadingTimes] = useState(false);
  const [availabilityError, setAvailabilityError] = useState(false);
  const availabilityRequest = useRef(0);
  const [d, setD] = useState<Details>({ name: "", email: "", phone: "", company: "", location: "", teamSize: "", hours: "4", notes: "", website: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Details, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState<{ id: string; email: string } | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  // month being shown
  const [view, setView] = useState(() => {
    const [y, m] = today.split("-").map(Number);
    return { y, m: m - 1 };
  });

  // preselect from the URL (?service=headshots&team=12&hours=6)
  useEffect(() => {
    const s = getService(params.get("service") || "");
    if (s) {
      setSvc(s);
      setStep(1);
      if (s.kind === "minis") setView({ y: 2026, m: 11 });
    }
    const team = params.get("team");
    const hours = params.get("hours");
    setD((p) => ({ ...p, teamSize: team && /^\d+$/.test(team) ? team : p.teamSize, hours: hours && ["4", "6", "8"].includes(hours) ? hours : p.hours }));
  }, [params]);

  const go = useCallback((s: Step) => {
    setStep(s);
    requestAnimationFrame(() => {
      const el = panel.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      if (Math.abs(window.scrollY - top) > 120) scrollToY(top);
      el.querySelector<HTMLElement>("[data-focus]")?.focus({ preventScroll: true });
    });
  }, []);

  const loadTimes = useCallback(async (day: string) => {
    const request = ++availabilityRequest.current;
    setLoadingTimes(true);
    setAvailabilityError(false);
    setTaken([]);
    setMinisCount(0);
    try {
      const params = new URLSearchParams({ date: day, service: svc?.id || "", hours: d.hours });
      const r = await fetch(`/api/availability?${params}`, { cache: "no-store" });
      if (!r.ok) throw new Error("Availability unavailable");
      const j = await r.json();
      if (request !== availabilityRequest.current) return;
      setTaken(Array.isArray(j.taken) ? j.taken : []);
      setMinisCount(Number(j.minisCount) || 0);
    } catch {
      if (request === availabilityRequest.current) setAvailabilityError(true);
    } finally {
      if (request === availabilityRequest.current) setLoadingTimes(false);
    }
  }, [svc?.id, d.hours]);

  const pickService = (s: BookingService) => {
    setSvc(s);
    if (date && !isDateBookable(s, date, today)) {
      setDate("");
      setTime("");
    }
    if (time && !s.times.includes(time)) setTime("");
    if (s.kind === "minis") setView({ y: 2026, m: 11 });
    go(1);
  };

  const pickDate = (day: string) => {
    setDate(day);
    setTime("");
    loadTimes(day);
    go(2);
  };

  const pickTime = (t: string) => {
    setTime(t);
    go(3);
  };

  // ---- calendar grid
  const cells = useMemo(() => {
    const first = new Date(Date.UTC(view.y, view.m, 1, 12));
    const startDow = first.getUTCDay();
    const days = new Date(Date.UTC(view.y, view.m + 1, 0, 12)).getUTCDate();
    const out: (string | null)[] = Array(startDow).fill(null);
    for (let i = 1; i <= days; i++) out.push(iso(view.y, view.m, i));
    while (out.length % 7) out.push(null);
    return out;
  }, [view]);
  const monthLabel = new Date(Date.UTC(view.y, view.m, 1, 12)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  const [ty, tm] = today.split("-").map(Number);
  const canPrev = view.y > ty || (view.y === ty && view.m > tm - 1);
  const shift = (n: number) => setView((v) => {
    const m = v.m + n;
    return { y: v.y + Math.floor(m / 12), m: ((m % 12) + 12) % 12 };
  });

  const minisFull = svc?.kind === "minis" && minisCount >= MINIS.maxFamilies;

  // ---- details validation (mirrors the server)
  const validate = (): boolean => {
    const e: Partial<Record<keyof Details, string>> = {};
    if (d.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Please enter a valid email address.";
    if (d.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a phone number we can reach you on.";
    if (svc?.needsLocation && d.location.trim().length < 3) e.location = `Please add the ${(svc.locationLabel || "location").toLowerCase()}.`;
    if (svc?.extra === "team") {
      const n = Number(d.teamSize);
      if (!Number.isFinite(n) || n < 1) e.teamSize = "How many people need headshots?";
    }
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`bk-${first}`)?.focus();
      return false;
    }
    return true;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError("");
    if (!svc || !date || !time) return;
    if (!validate()) return;
    setSubmitting(true);
    try {
      const r = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: svc.id, date, time, ...d }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.success) {
        setDone({ id: String(j.id || ""), email: String(j.email || "") });
        requestAnimationFrame(() => {
          const el = panel.current;
          if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 100);
        });
      } else if (r.status === 409) {
        setServerError(j.error || "That time was just taken. Please pick another.");
        await loadTimes(date);
        setTime("");
        go(2);
      } else {
        setServerError(j.error || "Something went wrong. Please try again.");
      }
    } catch {
      setServerError("network");
    } finally {
      setSubmitting(false);
    }
  };

  const mailto = useMemo(() => {
    if (!svc) return `mailto:${STUDIO.email}`;
    const body = [
      `Service: ${svc.name}`,
      date ? `Date: ${fmtDate(date)}` : "",
      time ? `Time: ${fmtTime(time)}` : "",
      d.teamSize ? `Team size: ${d.teamSize}` : "",
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Phone: ${d.phone}`,
      d.company ? `Company: ${d.company}` : "",
      d.location ? `Location: ${d.location}` : "",
      d.notes ? `Notes: ${d.notes}` : "",
    ].filter(Boolean).join("\n");
    return `mailto:${STUDIO.email}?subject=${encodeURIComponent(`Booking request: ${svc.name}`)}&body=${encodeURIComponent(body)}`;
  }, [svc, date, time, d]);

  const ics = useMemo(() => {
    if (!svc || !date || !time) return "";
    const [y, m, dd] = date.split("-");
    const [hh, mm] = time.split(":");
    const stamp = `${y}${m}${dd}T${hh}${mm}00`;
    const lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Future MK Photos//Booking//EN", "BEGIN:VEVENT",
      `UID:${done?.id || stamp}@futuremk.com`,
      `DTSTART;TZID=America/Chicago:${stamp}`,
      `SUMMARY:${svc.name} with Future MK Photos (requested)`,
      `DESCRIPTION:Requested on futuremk.com. Glen will confirm by email from ${STUDIO.email}.`,
      svc.kind === "minis" ? `LOCATION:${MINIS.place}` : d.location ? `LOCATION:${d.location.replace(/[,;]/g, " ")}` : "",
      "END:VEVENT", "END:VCALENDAR",
    ].filter(Boolean);
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
  }, [svc, date, time, d.location, done]);

  const quote = svc?.extra === "team" && Number(d.teamSize) > 0
    ? (() => {
        const n = Number(d.teamSize);
        const r = headshotRate(n);
        return r === null ? "Custom quote (30+ people)" : `$${(HEADSHOT_SESSION_FEE + r * n).toLocaleString("en-US")} estimated ($595 + ${n} × $${r})`;
      })()
    : "";

  // ---------------- render
  if (done && svc) {
    return (
      <div className="bk bk-done" ref={panel}>
        <div className="bk-done-card" role="status" aria-live="polite">
          <p className="bk-check" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="56" height="56"><path d="M10 25l9 9 19-20" fill="none" stroke="currentColor" strokeWidth="4" /></svg>
          </p>
          <h2 className="h2 sm">Request sent.</h2>
          <p className="lede">
            Thank you, {d.name.split(" ")[0]}. Your request for <strong>{svc.name}</strong> on <strong>{fmtDate(date)}</strong> at <strong>{fmtTime(time)}</strong> is with Glen. He replies from {STUDIO.email} to confirm the date and send your written quote.
          </p>
          <dl className="bk-sum-list">
            <div><dt>Reference</dt><dd>{done.id}</dd></div>
            <div><dt>Glen replies to</dt><dd>{d.email}</dd></div>
            {quote && <div><dt>Estimate</dt><dd>{quote}</dd></div>}
          </dl>
          <div className="btn-row">
            {ics && (
              <a className="btn" href={ics} download="future-mk-booking.ics">
                Add to calendar <Arrow />
              </a>
            )}
            <a className="btn ghost" href={STUDIO.phoneHref}>Questions? {STUDIO.phone}</a>
          </div>
          {done.email !== "sent" && (
            <p className="small">
              Your request is saved with us. If you would like a copy in your own sent mail, you can also{" "}
              <a className="link" href={mailto}>email it to {STUDIO.email}</a>.
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bk" ref={panel}>
      <ol className="bk-steps" aria-label="Booking steps">
        {STEPS.map((s, i) => {
          const reachable = i === 0 || (i === 1 && svc) || (i === 2 && svc && date) || (i === 3 && svc && date && time);
          return (
            <li key={s}>
              <button
                type="button"
                className={`bk-step${step === i ? " on" : ""}${i < step ? " past" : ""}`}
                aria-current={step === i ? "step" : undefined}
                disabled={!reachable}
                onClick={() => reachable && go(i as Step)}
              >
                <span className="bk-step-n" aria-hidden="true">{i < step ? <svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg> : i + 1}</span>
                {s}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="bk-body">
        <div className="bk-main">
          {serverError && serverError !== "network" && (
            <p className="bk-alert" role="alert">{serverError}</p>
          )}
          {serverError === "network" && (
            <p className="bk-alert" role="alert">
              We could not reach the booking server. Your details are still here: try again, or <a href={mailto}>send this request by email</a>.
            </p>
          )}

          {step === 0 && (
            <fieldset className="bk-panel">
              <legend className="h3" tabIndex={-1} data-focus>What are we shooting?</legend>
              <div className="bk-svcs">
                {BOOKING_SERVICES.map((s) => (
                  <button
                    type="button"
                    key={s.id}
                    className={`bk-svc${svc?.id === s.id ? " on" : ""}${s.kind === "minis" ? " minis" : ""}`}
                    aria-pressed={svc?.id === s.id}
                    onClick={() => pickService(s)}
                  >
                    <span className="bk-svc-name">{s.name}</span>
                    <span className="bk-svc-price">{s.price}</span>
                    <span className="bk-svc-blurb">{s.blurb}</span>
                    <span className="bk-svc-dur">{s.durationLabel}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 1 && svc && (
            <fieldset className="bk-panel">
              <legend className="h3" tabIndex={-1} data-focus>Pick a date</legend>
              <p className="small bk-hint">
                {svc.kind === "minis"
                  ? "Mini sessions run on Saturday Dec 12, with Saturday Dec 19 as the overflow date."
                  : svc.kind === "call"
                  ? "Planning calls run Monday to Friday."
                  : svc.days.length === 5
                  ? "Headshot days run Monday to Friday, from tomorrow onward."
                  : "Any open day from tomorrow onward."}
              </p>
              <div className="cal">
                <div className="cal-head">
                  <button type="button" className="cal-nav" onClick={() => shift(-1)} disabled={!canPrev} aria-label="Previous month">‹</button>
                  <p className="cal-month" aria-live="polite">{monthLabel}</p>
                  <button type="button" className="cal-nav" onClick={() => shift(1)} aria-label="Next month">›</button>
                </div>
                <div className="cal-grid">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((w) => (
                    <span className="cal-dow" key={w}>{w.slice(0, 2)}</span>
                  ))}
                  {cells.map((c, i) =>
                    c ? (
                      <button
                        type="button"
                        key={c}
                        className={`cal-day${c === date ? " on" : ""}${c === today ? " today" : ""}`}
                        disabled={!isDateBookable(svc, c, today)}
                        aria-pressed={c === date}
                        aria-label={fmtDate(c)}
                        onClick={() => pickDate(c)}
                      >
                        {Number(c.slice(8))}
                      </button>
                    ) : (
                      <span key={`e${i}`} className="cal-empty" />
                    )
                  )}
                </div>
              </div>
            </fieldset>
          )}

          {step === 2 && svc && date && (
            <fieldset className="bk-panel">
              <legend className="h3" tabIndex={-1} data-focus>Pick a start time</legend>
              <p className="small bk-hint">{fmtDate(date)}, Central time. {svc.durationLabel}.</p>
              {availabilityError ? (
                <p className="bk-alert" role="alert">Availability could not be checked. <button type="button" className="link" onClick={() => loadTimes(date)}>Try again</button> or <a href={STUDIO.phoneHref}>call us</a>.</p>
              ) : minisFull ? (
                <p className="bk-alert">
                  All {MINIS.maxFamilies} mini sessions on this day are taken.{" "}
                  {date !== MINIS.overflowDate && (
                    <button type="button" className="link" onClick={() => pickDate(MINIS.overflowDate)}>Choose the overflow date, Dec 19</button>
                  )}
                </p>
              ) : (
                <div className={`bk-times${loadingTimes ? " loading" : ""}`}>
                  {svc.times.map((t) => {
                    const isTaken = taken.includes(t);
                    return (
                      <button
                        type="button"
                        key={t}
                        className={`bk-time${t === time ? " on" : ""}`}
                        disabled={isTaken || loadingTimes}
                        aria-pressed={t === time}
                        onClick={() => pickTime(t)}
                      >
                        {fmtTime(t)}
                        {isTaken && <span className="sr"> (requested)</span>}
                      </button>
                    );
                  })}
                </div>
              )}
              <button type="button" className="link bk-back" onClick={() => go(1)}>Change date</button>
            </fieldset>
          )}

          {step === 3 && svc && date && time && (
            <form className="bk-panel" onSubmit={submit} noValidate>
              <h3 className="h3" tabIndex={-1} data-focus>Your details</h3>
              <div className="bk-fields">
                <Field id="name" label="Full name" value={d.name} err={errors.name} auto="name" onChange={(v) => setD({ ...d, name: v })} />
                <Field id="email" label="Email" type="email" value={d.email} err={errors.email} auto="email" onChange={(v) => setD({ ...d, email: v })} />
                <Field id="phone" label="Phone" type="tel" value={d.phone} err={errors.phone} auto="tel" onChange={(v) => setD({ ...d, phone: v })} />
                {(svc.id === "headshots" || svc.id === "event" || svc.id === "content") && (
                  <Field id="company" label="Company (optional)" value={d.company} auto="organization" onChange={(v) => setD({ ...d, company: v })} />
                )}
                {svc.extra === "team" && (
                  <Field id="teamSize" label="How many people?" type="number" value={d.teamSize} err={errors.teamSize} onChange={(v) => setD({ ...d, teamSize: v.replace(/\D/g, "").slice(0, 4) })} note={quote} />
                )}
                {svc.extra === "hours" && (
                  <div className="bk-field">
                    <label htmlFor="bk-hours">Coverage</label>
                    <select id="bk-hours" value={d.hours} onChange={(e) => setD({ ...d, hours: e.target.value })}>
                      <option value="4">4 hours, video $1,200</option>
                      <option value="6">6 hours, video $1,600</option>
                      <option value="8">8 hours, video $2,500</option>
                    </select>
                  </div>
                )}
                {(svc.needsLocation || svc.locationLabel) && (
                  <Field id="location" label={svc.locationLabel || "Location"} value={d.location} err={errors.location} auto="street-address" wide onChange={(v) => setD({ ...d, location: v })} />
                )}
                <div className="bk-field wide">
                  <label htmlFor="bk-notes">Anything we should know? (optional)</label>
                  <textarea id="bk-notes" rows={4} value={d.notes} onChange={(e) => setD({ ...d, notes: e.target.value })} placeholder={svc.id === "wedding" ? "Photo, film or both? Guest count, ceremony and reception venues." : svc.id === "event" ? "Run of show, speakers, photo as well as video?" : ""} />
                </div>
                <div className="hp" aria-hidden="true">
                  <label htmlFor="bk-website">Website</label>
                  <input id="bk-website" tabIndex={-1} autoComplete="off" value={d.website} onChange={(e) => setD({ ...d, website: e.target.value })} />
                </div>
              </div>
              <div className="bk-submit">
                <button type="submit" className="btn" disabled={submitting}>
                  {submitting ? "Sending…" : "Send booking request"} {!submitting && <Arrow />}
                </button>
                <p className="small">No payment now. Glen confirms by email with a written quote. See our <a className="link" href="/privacy">privacy policy</a>.</p>
              </div>
            </form>
          )}
        </div>

        <aside className="bk-sum" aria-label="Your booking so far">
          <p className="bk-sum-title">Your booking</p>
          <dl className="bk-sum-list">
            <div>
              <dt>Service</dt>
              <dd>{svc ? <>{svc.name}<small>{svc.price}</small></> : "Not chosen yet"}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{date ? fmtDate(date) : "Not chosen yet"}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{time ? `${fmtTime(time)} Central` : "Not chosen yet"}</dd>
            </div>
            {svc?.kind === "minis" && (
              <div>
                <dt>Place</dt>
                <dd>{MINIS.place}</dd>
              </div>
            )}
            {quote && (
              <div>
                <dt>Estimate</dt>
                <dd>{quote}</dd>
              </div>
            )}
          </dl>
          <p className="small bk-sum-note">
            Prefer to talk first? Call <a className="link" href={STUDIO.phoneHref}>{STUDIO.phone}</a> or email <a className="link" href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>.
          </p>
        </aside>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  err,
  type = "text",
  auto,
  wide,
  note,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  err?: string;
  type?: string;
  auto?: string;
  wide?: boolean;
  note?: string;
}) {
  return (
    <div className={`bk-field${wide ? " wide" : ""}${err ? " has-err" : ""}`}>
      <label htmlFor={`bk-${id}`}>{label}</label>
      <input
        id={`bk-${id}`}
        name={id}
        type={type}
        inputMode={type === "number" ? "numeric" : undefined}
        min={type === "number" ? 1 : undefined}
        value={value}
        autoComplete={auto}
        aria-invalid={!!err}
        aria-describedby={err ? `bk-${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {err && <span className="bk-err" id={`bk-${id}-err`}>{err}</span>}
      {!err && note && <span className="bk-note">{note}</span>}
    </div>
  );
}
