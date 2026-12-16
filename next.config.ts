import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS/JS site to ./out
// that any static host can serve (Vercel, Netlify, S3 + CloudFront, nginx).
// NEXT_PUBLIC_BASE_PATH is set by the GitHub Pages workflow (e.g. "/asclepxcare-landing").
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
};

export default nextConfig;
