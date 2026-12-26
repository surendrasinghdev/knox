import type { NextConfig } from "next";

// GitHub Pages serves the site from /knox. On the real domain, build with NEXT_PUBLIC_BASE_PATH="" .
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/knox";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default config;
