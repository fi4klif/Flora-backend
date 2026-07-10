import "dotenv/config";

import prisma from "../helper/prisma.js";

import { seedFeedback } from "./feedbackSeed.js";
import { seedBouqeut } from "./bouquetSeed.js";
import { seedOrder } from "./orderSeed.js";
import { resetSequence } from "../helper/resetSequence.js";

async function main() {
  await prisma.order.deleteMany();
  await prisma.feedback.deleteMany();
  await prisma.bouquet.deleteMany();

  const bouquetCount = await seedBouqeut(prisma);
  const feedbackCount = await seedFeedback(prisma);
  const orderCount = await seedOrder(prisma);

  console.log(`Seeded ${bouquetCount} bouquets, ${feedbackCount} feedbacks, and ${orderCount} orders`);

  await resetSequence("Bouquet");
  await resetSequence("Feedback");
  await resetSequence("Order");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
