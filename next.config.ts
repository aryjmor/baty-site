import type { NextConfig } from "next";

/**
 * BATY_EXPORT=1 produces a static, server-less preview (no API routes).
 * The production target is a Node runtime (Vercel or self-hosted) — see docs/DEPLOYMENT.md.
 */
const isExport = process.env.BATY_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // pdfkit reads its font metrics from node_modules at runtime: keep it out of the bundle.
  serverExternalPackages: ["pdfkit"],
  // Shared hosting reports many CPUs but little RAM: cap build workers.
  experimental: { cpus: Number(process.env.BUILD_CPUS || 2), workerThreads: false },
  ...(isExport
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : {
        images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 31536000, qualities: [75, 85, 90], deviceSizes: [390, 640, 828, 1080, 1440, 1920] },
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
        async redirects() {
          return [{ source: "/", destination: "/fr", permanent: true }];
        },
      }),
};

export default config;
