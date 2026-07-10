import prisma from "../helper/prisma.js";
import { genericFindAndCountAll } from "../helper/pagination.js";

function serializeOrder(item) {
  return {
    ...item,
    id: Number(item.id),
    productId: item.productId === null || item.productId === undefined ? null : Number(item.productId),
  };
}

export async function findAndCountAll(options = {}) {
  return genericFindAndCountAll(prisma.order, options, serializeOrder);
}

export async function findByPk(id) {
  const order = await prisma.order.findUnique({
    where: { id: Number(id) },
  });

  return order ? serializeOrder(order) : null;
}

export async function create(orderPayload) {
  const order = await prisma.order.create({
    data: {
      name: orderPayload.name,
      phone: orderPayload.phone,
      address: orderPayload.address,
      comment: orderPayload.comment ?? "",
      productId: orderPayload.productId ?? null,
    },
  });

  return serializeOrder(order);
}

export async function update(id, payload) {
  try {
    const data = {};

    if (payload.name !== undefined) {
      data.name = payload.name;
    }

    if (payload.phone !== undefined) {
      data.phone = payload.phone;
    }

    if (payload.address !== undefined) {
      data.address = payload.address;
    }

    if (payload.comment !== undefined) {
      data.comment = payload.comment;
    }

    if (payload.productId !== undefined) {
      data.productId = payload.productId ?? null;
    }

    const updated = await prisma.order.update({
      where: { id: Number(id) },
      data,
    });

    return serializeOrder(updated);
  } catch (error) {
    if (error?.code === "P2025") {
      return null;
    }
    throw error;
  }
}

export async function destroy(id) {
  try {
    await prisma.order.delete({
      where: { id: Number(id) },
    });
    return true;
  } catch (error) {
    if (error?.code === "P2025") {
      return false;
    }
    throw error;
  }
}

export default { findAndCountAll, findByPk, create, update, destroy };
