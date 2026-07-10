import "dotenv/config";

import prisma from "../helper/prisma.js";

await prisma.order.deleteMany();
await prisma.feedback.deleteMany();
await prisma.bouquet.deleteMany();

console.log("Database cleared for fresh seed");
await prisma.$executeRaw`SELECT setval('"Bouquet_id_seq"', COALESCE((SELECT MAX(id) FROM "Bouquet"), 0) + 1, false);`;
console.log("Counter ID for Bouquet updated successfully!");

await prisma.$disconnect();
