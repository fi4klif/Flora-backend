import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";

import { seedFeedback } from "./feedbackSeed.js";
import { seedBouqeut } from "./bouquetSeed.js";
import { seedOrder } from "./orderSeed.js";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.order.deleteMany();
  await prisma.feedback.deleteMany();
  await prisma.product.deleteMany();

  const bouqeutlaceCount = await seedBouqeut(prisma);
  const feedbackCount = await seedFeedback(prisma);
  const orderCount = await seedOrder(prisma);

  console.log(`Seeded ${bouqeutlaceCount} bouquet, ${feedbackCount} feedbacks, and ${orderCount} orders`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
