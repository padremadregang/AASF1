import type { NextConfig } from "next";

// Sitio 100% estático (carpeta out/), pensado para Netlify.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  turbopack: {
    root: __dirname,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
