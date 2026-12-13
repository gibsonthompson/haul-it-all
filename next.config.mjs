/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return ["/admin/:path*", "/admin-setup", "/api/:path*", "/signup"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }));
  },
  // We rent one size (a 16 ft trailer). The old 10 to 40 yard pages are gone;
  // permanent redirects keep any links or indexed URLs pointing somewhere real.
  async redirects() {
    return ["10", "15", "20", "30", "40"].map((y) => ({
      source: `/dumpster-rental/${y}-yard-dumpster`,
      destination: "/what-size-dumpster",
      permanent: true,
    }));
  },
};

export default nextConfig;
