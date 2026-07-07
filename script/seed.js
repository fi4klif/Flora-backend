import "dotenv/config";

import prisma from "../helper/prisma.js";

await prisma.order.deleteMany();
await prisma.feedback.deleteMany();
await prisma.bouquet.deleteMany();

console.log("Database cleared for fresh seed");

await prisma.$disconnect();
