import prisma from "./prisma.js";

export const resetSequence = async (tableName) => {
  try {
    const query = `SELECT setval('"${tableName}_id_seq"', COALESCE((SELECT MAX(id) FROM "${tableName}"), 0) + 1, false);`;

    await prisma.$executeRawUnsafe(query);

    console.log(`Counter ID for table ${tableName} updated successfully!`);
  } catch (error) {
    console.error(`Error updating counter for ${tableName}:`, error.message);
  }
};
