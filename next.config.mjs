/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2400],
  },
  async redirects() {
    return [
      { source: "/services", destination: "/", permanent: true },
      { source: "/services/photography", destination: "/headshots", permanent: true },
      { source: "/services/videography", destination: "/events", permanent: true },
      // Old pages from the previous site. Each goes to the page that now covers
      // the same topic. Old pages with no match return 404 instead of being sent
      // to the homepage (Google treats mass homepage redirects as soft 404s).
      { source: "/quote/photography", destination: "/book", permanent: true },
      { source: "/quote/videography", destination: "/book", permanent: true },
      { source: "/blog/how-much-does-a-wedding-photographer-cost-in-2026", destination: "/weddings", permanent: true },
      { source: "/blog/how-to-choose-a-wedding-photographer-you-won-t-regret", destination: "/weddings", permanent: true },
      { source: "/blog/why-smart-couples-book-both-wedding-photo-and-video", destination: "/weddings", permanent: true },
      { source: "/blog/what-to-wear-for-your-engagement-photo-session", destination: "/weddings", permanent: true },
      { source: "/blog/brand-photos-losing-customers", destination: "/headshots", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page(book|headshots|weddings|privacy|terms).html", destination: "/:page", permanent: true },
      { source: "/content", destination: "/events", permanent: true },
      { source: "/minis", destination: "/christmas-minis", permanent: true },
    ];
  },
};
export default nextConfig;
