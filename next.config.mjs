/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  reactStrictMode: true,

  // The previous static site served pages as /about.html and /projects/<slug>.html, and Google has
  // indexed those URLs. Keep them exactly as the public URLs and map them to the app routes.
  async rewrites() {
    return [
      { source: "/about.html", destination: "/about" },
      { source: "/projects/:slug.html", destination: "/projects/:slug" },
    ];
  },

  // Legacy URLs from an older build (reported in Search Console). Permanent redirects.
  async redirects() {
    return [
      { source: "/work", destination: "/#projects", permanent: true },
      { source: "/work/driftcheck", destination: "/projects/driftcheck.html", permanent: true },
      { source: "/work/grademind", destination: "/projects/grademind.html", permanent: true },
      { source: "/work/prysm", destination: "/projects/prysm.html", permanent: true },
      { source: "/work/minchal", destination: "/#projects", permanent: true },
      { source: "/experiments", destination: "/#projects", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },

  async headers() {
    return [
      // Images, video and icons are cached for a week. The résumé keeps its URL when it is replaced, so it is
      // revalidated on every visit instead: nobody is served an old one from cache.
      { source: "/assets/:path((?!Shreekumar-B-Resume\\.pdf$).*)", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      { source: "/assets/Shreekumar-B-Resume.pdf", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
