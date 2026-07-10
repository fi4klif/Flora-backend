export const orders = [
  {
    id: 1,
    name: "John Smith",
    phone: "+15550102030",
    address: "123 Maple Street, New York",
    comment: "Interested in the Loft model, please call to discuss installation.",
    productIndex: 0,
  },
  {
    id: 2,
    name: "Alice Johnson",
    phone: "+15550987654",
    address: "456 Oak Avenue, Apt 4B, Chicago",
    comment: "Order for the Alpine Rock model. Prefer weekend delivery.",
    productIndex: 1,
  },
  {
    id: 3,
    name: "Robert Brown",
    phone: "+15550456789",
    address: "789 Pine Road, Seattle",
    comment: "Need a consultation for selecting a fireplace for a 35 sq.m. living room.",
    productIndex: null,
  },
];

export async function seedOrder(prisma) {
  if (orders.length === 0) {
    return 0;
  }

  const bouquets = await prisma.bouquet.findMany({
    orderBy: { id: "asc" },
    select: { id: true },
  });

  const data = orders.map(({ productIndex, ...order }) => ({
    ...order,
    productId: productIndex == null ? null : (bouquets[productIndex]?.id ?? null),
  }));

  await prisma.order.createMany({ data });
  return data.length;
}
