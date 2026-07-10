import prisma from "../helper/prisma.js";
import { genericFindAndCountAll } from "../helper/pagination.js";

function serializeBouquet(item) {
  return {
    ...item,
    id: Number(item.id),
    price: Number(item.price),
    favorite: Boolean(item.favorite),
  };
}

export async function findAndCountAll(options = {}) {
  return genericFindAndCountAll(prisma.bouquet, options, serializeBouquet);
}

export async function findByPk(id) {
  const bouquet = await prisma.bouquet.findUnique({
    where: { id: Number(id) },
  });

  return bouquet ? serializeBouquet(bouquet) : null;
}

export async function create(payload) {
  const created = await prisma.bouquet.create({
    data: {
      title: payload.title,
      description: payload.description ?? "",
      price: Number(payload.price),
      image: payload.image,
      favorite: Boolean(payload.favorite ?? false),
    },
  });

  return serializeBouquet(created);
}

export async function update(id, payload) {
  try {
    const data = {};

    if (payload.title !== undefined) {
      data.title = payload.title;
    }

    if (payload.description !== undefined) {
      data.description = payload.description;
    }

    if (payload.price !== undefined) {
      data.price = Number(payload.price);
    }

    if (payload.favorite !== undefined) {
      data.favorite = Boolean(payload.favorite);
    }

    if (payload.image !== undefined) {
      data.image = payload.image;
    }

    const updated = await prisma.bouquet.update({
      where: { id: Number(id) },
      data,
    });

    return serializeBouquet(updated);
  } catch (error) {
    if (error?.code === "P2025") {
      return null;
    }
    throw error;
  }
}

export async function destroy(id) {
  try {
    await prisma.bouquet.delete({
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
