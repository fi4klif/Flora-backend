import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function parseCorsOrigin() {
  const defaults =
    process.env.NODE_ENV === "production"
      ? ["https://your-frontend-domain.com"]
      : ["http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3000"];
  const fromEnv = (process.env.CORS_ORIGIN ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  return [...new Set([...fromEnv, ...defaults])];
}

const config = {
  port: Number(process.env.PORT) || 3001,
  nodeEnv: process.env.NODE_ENV ?? "development",
  corsOrigin: parseCorsOrigin(),
  dbFilePath: process.env.DB_FILE_PATH || path.join(__dirname, "db", "db.json"),
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    apiKey: process.env.CLOUDINARY_API_KEY?.trim(),
    apiSecret: process.env.CLOUDINARY_API_SECRET?.trim(),
    folder: process.env.CLOUDINARY_FOLDER?.trim() || "flora",
  },

  database: {
    url:
      process.env.DATABASE_URL ||
      "postgresql://finklif:finklif@localhost:5433/flora_db",
    dialect: "postgres",
    logging: process.env.NODE_ENV === "development" ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },

  uploadDirs: {
    temp: path.join(__dirname, "temp"),
    public: path.join(__dirname, "public", "photos"),
  },
};

export default config;
