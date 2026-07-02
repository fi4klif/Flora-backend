import { readFileSync, writeFileSync } from "node:fs";

import config from "../envConfig.js";

function readFromDisk() {
  const raw = readFileSync(config.dbFilePath, "utf-8");
  return JSON.parse(raw);
}

export function loadDb() {
  return readFromDisk();
}

export function saveDb(db) {
  writeFileSync(config.dbFilePath, `${JSON.stringify(db, null, 4)}\n`, "utf-8");
  return db;
}
