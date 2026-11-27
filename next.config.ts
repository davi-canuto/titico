import type { NextConfig } from "next";

const legacyPrefixes = ["lobby", "login", "register", "planos", "admin", "checkout", "dashboard", "preview"];

const nextConfig: NextConfig = {
  async redirects() {
    return legacyPrefixes.flatMap((p) => [
      { source: `/${p}`, destination: "/", permanent: false },
      { source: `/${p}/:path*`, destination: "/", permanent: false },
    ]);
  },
};

export default nextConfig;
