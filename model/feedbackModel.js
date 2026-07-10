import prisma from "../helper/prisma.js";
import { genericFindAndCountAll } from "../helper/pagination.js";

function serializeFeedback(item) {
  return {
    ...item,
    id: Number(item.id),
    rating: Number(item.rating),
  };
}

export async function findAndCountAll(options = {}) {
  return genericFindAndCountAll(prisma.feedback, options, serializeFeedback);
}

export async function findByPk(id) {
  const feedback = await prisma.feedback.findUnique({
    where: { id: Number(id) },
  });

  return feedback ? serializeFeedback(feedback) : null;
}

export async function create(payload) {
  const created = await prisma.feedback.create({
    data: {
      rating: Number(payload.rating),
      text: payload.text,
      author: payload.author,
      location: payload.location,
    },
  });

  return serializeFeedback(created);
}

export async function update(id, payload) {
  try {
    const data = {};

    if (payload.rating !== undefined) {
      data.rating = Number(payload.rating);
    }

    if (payload.text !== undefined) {
      data.text = payload.text;
    }

    if (payload.author !== undefined) {
      data.author = payload.author;
    }

    if (payload.location !== undefined) {
      data.location = payload.location;
    }

    const updated = await prisma.feedback.update({
      where: { id: Number(id) },
      data,
    });

    return serializeFeedback(updated);
  } catch (error) {
    if (error?.code === "P2025") {
      return null;
    }
    throw error;
  }
}

export async function destroy(id) {
  try {
    await prisma.feedback.delete({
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
