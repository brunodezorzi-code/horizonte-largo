import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O site público é HTML estático em public/ (gerado de site-fonte/); "/" serve o index.html.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/index.html" }] };
  },
  // o link de teste que foi mandado aos donos leva ao site, que agora é o mesmo
  async redirects() {
    return [{ source: "/teste", destination: "/", permanent: false }];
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
