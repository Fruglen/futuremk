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
      { source: "/services/:slug*", destination: "/", permanent: true },
      { source: "/quote/:slug*", destination: "/book", permanent: true },
      { source: "/blog", destination: "/", permanent: false },
      { source: "/blog/:slug*", destination: "/", permanent: false },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page(book|headshots|weddings|privacy|terms).html", destination: "/:page", permanent: true },
      { source: "/content", destination: "/events", permanent: true },
      { source: "/minis", destination: "/christmas-minis", permanent: true },
    ];
  },
};
export default nextConfig;
