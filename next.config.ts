import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Semua gambar sudah berupa WebP yang dioptimalkan; dipakai apa adanya agar ketajaman tidak turun.
  images: { unoptimized: true },
  /* config options here */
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
