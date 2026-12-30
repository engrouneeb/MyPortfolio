import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH="/repo-name" when deploying to GitHub Pages under a
// sub-path. Leave it empty for Vercel, Netlify, Cloudflare Pages or a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
