import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a plain HTML/CSS/JS site to ./out for any static host.
  output: "export",
  // GitHub Pages serves a project site under /<repo-name>; the deploy workflow sets BASE_PATH.
  basePath: process.env.BASE_PATH || undefined,
  // Emit /index.html style folders so hosts without rewrites (GitHub Pages, S3) serve clean URLs.
  trailingSlash: true,
  images: { unoptimized: true },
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
