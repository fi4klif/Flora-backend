import "dotenv/config";
import app from "./app.js";
import config from "./envConfig.js";
import prisma from "./helper/prisma.js";

async function shutdown() {
  await prisma.$disconnect();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

try {
  await prisma.$connect();
} catch (error) {
  console.warn("Prisma connection skipped or unavailable:", error.message);
}

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
  console.log(`Swagger UI: http://localhost:${config.port}/api-docs`);
});
