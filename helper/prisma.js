import { PrismaClient } from "@prisma/client";

function createPrismaClient() {
  const stub = {
    $connect: async () => undefined,
    $disconnect: async () => undefined,
    $executeRaw: async () => undefined,
    $queryRaw: async () => [],
  };

  if (!process.env.DATABASE_URL) {
    return stub;
  }

  try {
    return new PrismaClient();
  } catch (error) {
    console.warn("Prisma client initialization failed, using fallback stub:", error.message);
    return stub;
  }
}

const prisma = globalThis.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
}

export default prisma;
