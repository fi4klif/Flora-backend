import { Sequelize } from "sequelize";
import config from "../envConfig.js";

const isProduction = process.env.NODE_ENV === "production";

const sequelize = new Sequelize(config.database.url, {
  dialect: config.database.dialect,
  logging: config.database.logging,
  pool: config.database.pool,
  dialectOptions: isProduction
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      }
    : {},
});

export async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection successful");

    // Sync models with database
    await sequelize.sync({ alter: true });
    console.log("✅ Database models synced");

    return sequelize;
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
}

export default sequelize;
