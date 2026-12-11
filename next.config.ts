import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O site público é HTML estático em public/ (index.html, css, js, img); "/" serve esse arquivo.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/index.html" }] };
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
