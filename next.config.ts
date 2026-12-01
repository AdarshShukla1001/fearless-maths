import type { NextConfig } from "next";

// GitHub Pages serves plain files from a sub-folder, so that build sets PAGES=1 and BASE_PATH=/repo-name.
const pages = process.env.PAGES === "1";
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["three"],
  ...(pages ? { output: "export" as const, basePath, trailingSlash: true } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
