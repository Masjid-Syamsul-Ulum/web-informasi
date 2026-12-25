import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hasil build berupa file statis di folder out/.
  output: "export",
  // Situs statis tidak punya server untuk mengubah ukuran gambar.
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
