import prisma from "../helper/prisma.js";

function serializeBouquet(item) {
  return {
    ...item,
    id: Number(item.id),
    price: Number(item.price),
    favorite: Boolean(item.favorite),
  };
}

export async function findAll() {
  const bouquets = await prisma.bouquet.findMany({
    orderBy: { createdAt: "desc" },
  });

  return bouquets.map(serializeBouquet);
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
      img1x: payload.img1x ?? payload.photoURL ?? "/image/default-bouquet@1x.jpg",
      img2x: payload.img2x ?? payload.photoURL ?? "/image/default-bouquet@2x.webp",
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

    if (payload.img1x !== undefined) {
      data.img1x = payload.img1x;
    }

    if (payload.img2x !== undefined) {
      data.img2x = payload.img2x;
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

export default { findAll, findByPk, create, update, destroy };
