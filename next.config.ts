import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Payload's Postgres adapter pulls in drizzle-kit/esbuild at runtime; keep
  // those server-only packages out of the Turbopack bundle (Next 16 docs:
  // serverExternalPackages opts a dependency out of bundling).
  serverExternalPackages: ["@payloadcms/db-postgres", "@payloadcms/drizzle", "drizzle-kit", "esbuild"],
  turbopack: {
    root: dirname,
  },
};

export default nextConfig;
