/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async rewrites() {
    return [
      { source: "/assets-redesign/css/site.css", destination: "/css/site.css" },
      { source: "/assets-redesign/js/site.js", destination: "/js/site.js" },
    ];
  },
};
export default nextConfig;
