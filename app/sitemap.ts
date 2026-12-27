import type { MetadataRoute } from "next";

// lastModified is the date each page's content last changed.
const pages: [string, string][] = [
  ["", "2026-12-27"],
  ["/headshots", "2026-12-27"],
  ["/events", "2026-12-27"],
  ["/weddings", "2026-12-27"],
  ["/portraits", "2026-12-27"],
  ["/christmas-minis", "2026-12-07"],
  ["/book", "2026-12-07"],
  ["/privacy", "2026-12-07"],
  ["/terms", "2026-12-07"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([p, date]) => ({
    url: `https://futuremk.com${p}`,
    lastModified: new Date(date),
    changeFrequency: p === "/christmas-minis" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p === "/headshots" || p === "/book" ? 0.9 : 0.7,
  }));
}
