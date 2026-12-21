import type { NextConfig } from "next";
import imageWidths from "./lib/image-widths.json";

const nextConfig: NextConfig = {
  // Build a fully static site into ./out, served by Cloudflare (see wrangler.jsonc).
  output: "export",
  // Pin the project root. Without this Next infers it from a stray lockfile in
  // the user's home folder, which also stops CSS changes from reloading.
  turbopack: {
    root: __dirname,
  },
  images: {
    // A static export has no server to resize images. scripts/build-images.mjs
    // writes WebP copies of the site's photos at these widths, and the loader
    // points srcset at them; full URLs (Vlozi uploads) pass through as they are.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: imageWidths.deviceSizes,
    imageSizes: imageWidths.imageSizes,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        // Photos uploaded to Vlozi Collections.
        protocol: 'https',
        hostname: 'cdn.vlozi.app',
      },
    ],
  },
  // The /articles -> /blogs redirects live in public/_redirects, which
  // Cloudflare reads; Next's own redirects() does not run in a static export.
};

export default nextConfig;
