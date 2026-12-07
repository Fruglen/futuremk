import type { MetadataRoute } from "next";

const pages = ["", "/headshots", "/events", "/weddings", "/portraits", "/christmas-minis", "/book", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `https://futuremk.com${p}`,
    lastModified: new Date("2026-12-07"),
    changeFrequency: p === "/christmas-minis" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p === "/headshots" || p === "/book" ? 0.9 : 0.7,
  }));
}
