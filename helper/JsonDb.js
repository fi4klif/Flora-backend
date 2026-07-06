import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import config from "../envConfig.js";

function readFromDisk() {
  const dir = path.dirname(config.dbFilePath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  if (!existsSync(config.dbFilePath)) {
    const seedPath = path.join(dir, "db.seed.json");
    if (existsSync(seedPath)) {
      const seed = JSON.parse(readFileSync(seedPath, "utf-8"));
      writeFileSync(config.dbFilePath, `${JSON.stringify(seed, null, 2)}\n`, "utf-8");
      return seed;
    }

    return { bouquets: [], feedback: [], orders: [], bestsellers: [] };
  }

  const raw = readFileSync(config.dbFilePath, "utf-8");
  return JSON.parse(raw);
}

export function loadDb() {
  return readFromDisk();
}

export function saveDb(db) {
  const dir = path.dirname(config.dbFilePath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  writeFileSync(config.dbFilePath, `${JSON.stringify(db, null, 2)}\n`, "utf-8");
  return db;
}
