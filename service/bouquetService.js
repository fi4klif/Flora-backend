import { loadDb } from "../helper/JsonDb.js";
import * as Bouquet from "../model/bouquetModel.js";
import { HttpError } from "../middleware/error.js";
import { HTTP_STATUS } from "../constant/httpStatus.js";

export async function getAllBouquets() {
  return Bouquet.findAll();
}

export async function getBouquetById(id) {
  const bouquet = Bouquet.findByPk(id);
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, "Bouquet not found");
  }

  return bouquet;
}

export async function createBouquet(data) {
  return Bouquet.create(data);
}

export async function updateBouquet(id, data) {
  if (Object.keys(data).length === 0) {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, "No fields to update");
  }

  const bouquet = Bouquet.update(id, data);
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, "Bouquet not found");
  }

  return bouquet;
}

export async function deleteBouquet(id) {
  const removed = Bouquet.destroy(id);
  if (!removed) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, "Bouquet not found");
  }

  return { message: "Bouquet deleted successfully" };
}

export async function updateFavoriteBouquet(id, isFavorite) {
  const bouquet = Bouquet.update(id, { favorite: isFavorite });
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, "Bouquet not found");
  }

  return bouquet;
}

export async function updateBouquetPhoto(id, photoURL) {
  const bouquet = Bouquet.update(id, { img1x: photoURL, img2x: photoURL });
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, "Bouquet not found");
  }

  return bouquet;
}

export async function getBestSellers() {
  const db = loadDb();
  return Array.isArray(db.bestsellers) ? db.bestsellers : [];
}
