import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __direname = path.dirname(fileURLToPath(import.meta.url));
const dbDir = path.resolve(__direname, "../db");
const dbPath = path.join(dbDir, "db.json");
const seedPath = path.join(dbDir, "db.seed.json");

if (!existsSync(dbDir)) {
  mkdirSync(dbDir, { recursive: true });
}

if (!existsSync(seedPath)) {
  console.error("Missing data/db.seed.json file");
  process.exit(1);
}

copyFileSync(seedPath, dbPath);
console.log(`Database written to ${dbPath}`);
