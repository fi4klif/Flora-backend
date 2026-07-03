import gravatar from "gravatar";
import Bouquet from "../model/bouquetModel.js";
import { HttpError } from "../middleware/error.js";
import { HTTP_STATUS } from "../constant/httpStatus.js";

// Get all bouquets
export async function getAllBouquets(filter = {}) {
  try {
    const bouquets = await Bouquet.findAll({
      where: filter,
      order: [["createdAt", "DESC"]],
    });
    return bouquets;
  } catch (error) {
    throw new HttpError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "Failed to fetch bouquets");
  }
}

// Get bouquet by ID
export async function getBouquetById(id) {
  try {
    const bouquet = await Bouquet.findByPk(id);
    if (!bouquet) {
      throw new HttpError(HTTP_STATUS.NOT_FOUND, "Bouquet not found");
    }
    return bouquet;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "Failed to fetch bouquet");
  }
}

// Create bouquet
export async function createBouquet(data) {
  try {
    const photoURL = gravatar.url(data.title || "bouquet", { s: "200", d: "identicon" });

    const bouquet = await Bouquet.create({
      title: data.title,
      description: data.description || "",
      price: data.price,
      photoURL,
      favorite: data.favorite || false,
    });

    return bouquet;
  } catch (error) {
    console.error("Create bouquet error:", error);
    throw new HttpError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "Failed to create bouquet");
  }
}

// Update bouquet
export async function updateBouquet(id, data) {
  try {
    const bouquet = await getBouquetById(id);

    // Check if body is empty
    if (Object.keys(data).length === 0) {
      throw new HttpError(HTTP_STATUS.BAD_REQUEST, "No fields to update");
    }

    await bouquet.update(data);
    return bouquet;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "Failed to update bouquet");
  }
}

// Delete bouquet
export async function deleteBouquet(id) {
  try {
    const bouquet = await getBouquetById(id);
    await bouquet.destroy();
    return { message: "Bouquet deleted successfully" };
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "Failed to delete bouquet");
  }
}

// Update favorite status
export async function updateFavoriteBouquet(id, isFavorite) {
  try {
    const bouquet = await getBouquetById(id);
    await bouquet.update({ favorite: isFavorite });
    return bouquet;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "Failed to update favorite status");
  }
}

// Update bouquet photo
export async function updateBouquetPhoto(id, photoURL) {
  try {
    const bouquet = await getBouquetById(id);
    await bouquet.update({ photoURL });
    return bouquet;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "Failed to update photo");
  }
}
