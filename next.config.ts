import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    output: "standalone",
    // Keep development output separate from production builds.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev-cloudsdays" : ".next",
  };
}
