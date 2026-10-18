import type { NextConfig } from "next";

// English lives at "/", Russian at "/ru", Arabic at "/ar": one [lang] route serves all three.
const nextConfig: NextConfig = {
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/en" }] };
  },
  async redirects() {
    return [{ source: "/en", destination: "/", permanent: true }];
  },
};

export default nextConfig;
