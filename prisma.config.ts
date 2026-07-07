import "dotenv/config";
import { defineConfig } from "prisma/config";

const databaseUrl =
  process.env.DATABASE_URL ??
  "postgresql://finklif:finklif@localhost:5433/flora_db";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "node seed/index.js",
  },
  datasource: {
    url: databaseUrl,
  },
});
