// Single source of truth for Future MK Photos facts used across the site.
// Every price here comes from the approved packages sheet (Dec 6, 2026).

export const STUDIO = {
  name: "Future MK Photos",
  short: "Future MK",
  lead: "Glen Fru",
  city: "Richardson, TX",
  area: "Dallas-Fort Worth",
  since: 2019,
  email: "info@futuremk.com",
  phone: "(469) 974-7444",
  phoneHref: "tel:+14699747444",
  instagram: "https://www.instagram.com/futuremkphotos/",
  instagramHandle: "@futuremkphotos",
  galleries: "https://glenfru.picflow.com",
  url: "https://futuremk.com",
};

export const NAV = [
  { href: "/headshots", label: "Headshots" },
  { href: "/events", label: "Events & Content" },
  { href: "/weddings", label: "Weddings" },
  { href: "/portraits", label: "Portraits" },
  { href: "/christmas-minis", label: "Christmas minis" },
];

export const HEADSHOT_SESSION_FEE = 595;
export const HEADSHOT_TIERS = [
  { people: 5, per: 245 },
  { people: 10, per: 215 },
  { people: 15, per: 185 },
  { people: 25, per: 165 },
];

/** Per-person rate for a team size; null means 30+ (custom quote). */
export function headshotRate(people: number): number | null {
  if (people >= 30) return null;
  if (people >= 25) return 165;
  if (people >= 15) return 185;
  if (people >= 10) return 215;
  return 245;
}

export const EVENT_VIDEO = [
  { hours: 4, price: 1200 },
  { hours: 6, price: 1600 },
  { hours: 8, price: 2500 },
];

export const MINIS = {
  price: 200,
  place: "Prairie Creek Park, Richardson",
  dates: ["2026-12-12", "2026-12-19"],
  mainDate: "2026-12-12",
  overflowDate: "2026-12-19",
  maxFamilies: 7,
  first: "14:00",
  last: "16:45",
  galleryBy: "Dec 20",
};

export type BookingService = {
  id: string;
  name: string;
  price: string;
  blurb: string;
  durationLabel: string;
  /** "minis" uses fixed dates and 15-minute slots. */
  kind: "standard" | "minis" | "call";
  days: number[]; // 0 = Sunday
  times: string[]; // 24h "HH:MM"
  needsLocation: boolean;
  locationLabel?: string;
  extra?: "team" | "hours";
};

function range(startH: number, endH: number, stepMin: number): string[] {
  const out: string[] = [];
  for (let m = startH * 60; m <= endH * 60; m += stepMin) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

export const BOOKING_SERVICES: BookingService[] = [
  {
    id: "headshots",
    name: "Team headshots",
    price: "$595 session + from $165 per person",
    blurb: "We set up lighting and a backdrop at your office. One retouched headshot per person, free.",
    durationLabel: "Half day on site, sized to your team",
    kind: "standard",
    days: [1, 2, 3, 4, 5],
    times: range(8, 15, 60),
    needsLocation: true,
    locationLabel: "Office address",
    extra: "team",
  },
  {
    id: "event",
    name: "Corporate event",
    price: "Video from $1,200 for 4 hours",
    blurb: "Conferences, launches, galas and team days. Photo, film, or both.",
    durationLabel: "4, 6 or 8 hours of coverage",
    kind: "standard",
    days: [0, 1, 2, 3, 4, 5, 6],
    times: range(7, 19, 60),
    needsLocation: true,
    locationLabel: "Venue",
    extra: "hours",
  },
  {
    id: "content",
    name: "Brand content",
    price: "5 videos from $500",
    blurb: "Five finished videos, edited and ready to post. More at $100 each.",
    durationLabel: "One shoot day",
    kind: "standard",
    days: [1, 2, 3, 4, 5, 6],
    times: range(9, 16, 60),
    needsLocation: true,
    locationLabel: "Shoot location",
  },
  {
    id: "wedding",
    name: "Wedding",
    price: "Photo from $1,500 / film from $2,000",
    blurb: "Full gallery, 40 retouched signature images free, or the full film, color graded.",
    durationLabel: "Your wedding day",
    kind: "standard",
    days: [0, 1, 2, 3, 4, 5, 6],
    times: range(9, 18, 60),
    needsLocation: true,
    locationLabel: "Venue",
  },
  {
    id: "portrait",
    name: "Portrait or family",
    price: "$350",
    blurb: "One session, one location. 10 retouched images of your choice, free.",
    durationLabel: "About one hour",
    kind: "standard",
    days: [0, 1, 2, 3, 4, 5, 6],
    times: range(9, 18, 60),
    needsLocation: false,
    locationLabel: "Preferred location (optional)",
  },
  {
    id: "minis",
    name: "Christmas mini session",
    price: "$200",
    blurb: "15 minutes at Prairie Creek Park, Richardson. Saturday Dec 12, overflow Dec 19.",
    durationLabel: "15 minutes",
    kind: "minis",
    days: [6],
    times: range(14, 16.75, 15),
    needsLocation: false,
  },
  {
    id: "call",
    name: "Planning call",
    price: "Free",
    blurb: "Twenty minutes with Glen to scope your shoot and get a written quote.",
    durationLabel: "20 minutes by phone",
    kind: "call",
    days: [1, 2, 3, 4, 5],
    times: range(9, 17.5, 30),
    needsLocation: false,
  },
];

export function getService(id: string) {
  return BOOKING_SERVICES.find((s) => s.id === id);
}

export function fmtTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m).padStart(2, "0")} ${ap}`;
}

export function fmtDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  return dt.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** Today's date in Dallas, as YYYY-MM-DD. */
export function todayCT(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  return parts; // en-CA gives YYYY-MM-DD
}

export function dayOfWeek(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
}

/** Server and client share this to decide if a date can be requested. */
export function isDateBookable(service: BookingService, iso: string, today = todayCT()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || !Number.isFinite(Date.parse(iso)) || new Date(iso).toISOString().slice(0, 10) !== iso) return false;
  if (service.kind === "minis") return MINIS.dates.includes(iso) && iso >= today;
  if (iso <= today) return false; // next-day onward
  // up to ~18 months out
  const [y, m] = today.split("-").map(Number);
  const limit = `${y + 1}-${String(m).padStart(2, "0")}-28`;
  if (service.id !== "wedding" && iso > limit) return false;
  return service.days.includes(dayOfWeek(iso));
}
