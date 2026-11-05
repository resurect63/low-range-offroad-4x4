import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const generated = JSON.parse(readFileSync(resolve(process.cwd(), "content/generated/site.json"), "utf8"));

function normalizeBasePath(value?: string) {
  if (!value || value === "/") return "";
  return `/${value.replace(/^\/+|\/+$/g, "")}`;
}

const arcadeSite = generated as { siteType?: string; hosting?: { basePath?: string } };
const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH || arcadeSite.hosting?.basePath);

const nextConfig: NextConfig = {
  output: "export",
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
