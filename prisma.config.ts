/**
 * prisma.config.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Prisma 7+ configuration file.
 *
 * In Prisma v7, the datasource URL is no longer read from schema.prisma.
 * It must be declared here under `datasource.url` (for the CLI / Migrate).
 * The database adapter is passed at runtime via `new PrismaClient({ adapter })`
 * (see src/lib/prisma.ts) — it cannot be configured here.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import "dotenv/config"; // must be first — loads .env before any process.env access

import path from "node:path";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),

  migrations: {
    seed: "tsx prisma/seed.ts",
  },

  datasource: {
    // Migrations need a direct (non-pooler) connection.
    // At runtime PrismaClient uses DATABASE_URL (pooler) via the pg adapter.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
});
