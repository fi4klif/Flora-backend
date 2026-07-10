import prisma from "./prisma.js";

/**
 * @param {Object} prismaModel
 * @param {Object} options
 * @param {Function} [serializeFn]
 */
export async function genericFindAndCountAll(prismaModel, options = {}, serializeFn = null) {
  const { limit, offset, order, where, include } = options;
  const take = limit !== undefined ? Number(limit) : undefined;
  const skip = offset !== undefined ? Number(offset) : undefined;
  let orderBy = undefined;
  if (order && Array.isArray(order) && order[0]) {
    const [sortBy, sortOrder] = order[0];
    orderBy = { [sortBy]: sortOrder };
  }
  const [rows, count] = await prisma.$transaction([
    prismaModel.findMany({
      where,
      skip,
      take,
      orderBy,
      include,
    }),
    prismaModel.count({ where }),
  ]);
  const serializedRows = serializeFn ? rows.map(serializeFn) : rows;

  return {
    rows: serializedRows,
    count,
  };
}
