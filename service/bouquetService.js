import * as Bouquet from "../model/bouquetModel.js";
import { HttpError } from "../middleware/error.js";
import { HTTP_STATUS } from "../constant/httpStatus.js";
import { apiMessages } from "../constant/messages.js";
import {
  DEFAULT_IMG_1X,
  DEFAULT_IMG_2X,
  deleteImagesByUrls,
  isCloudinaryUrl,
  uploadBouquetImage,
} from "../helper/cloudinaryStorage.js";

async function removeStoredImages(bouquet) {
  if (!bouquet) {
    return;
  }

  const urls = [bouquet.img1x, bouquet.img2x].filter((url) => isCloudinaryUrl(url));
  await deleteImagesByUrls(urls);
}

export async function getAllBouquets() {
  return Bouquet.findAll();
}

export async function getBouquetById(id) {
  const bouquet = await Bouquet.findByPk(id);
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, apiMessages.bouquetNotFound);
  }

  return bouquet;
}

export async function createBouquet(data, file) {
  if (file) {
    const imageUrls = await uploadBouquetImage(file);
    return Bouquet.create({ ...data, ...imageUrls });
  }

  return Bouquet.create(data);
}

export async function updateBouquet(id, data) {
  if (Object.keys(data).length === 0) {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, "No fields to update");
  }

  const bouquet = await Bouquet.update(id, data);
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, apiMessages.bouquetNotFound);
  }

  return bouquet;
}

export async function deleteBouquet(id) {
  const bouquet = await Bouquet.findByPk(id);
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, apiMessages.bouquetNotFound);
  }

  await removeStoredImages(bouquet);
  await Bouquet.destroy(id);

  return { message: apiMessages.bouquetDeleted };
}

export async function updateFavoriteBouquet(id, isFavorite) {
  const bouquet = await Bouquet.update(id, { favorite: isFavorite });
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, apiMessages.bouquetNotFound);
  }

  return bouquet;
}

export async function uploadBouquetPhoto(id, file) {
  const bouquet = await Bouquet.findByPk(id);
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, apiMessages.bouquetNotFound);
  }

  const imageUrls = await uploadBouquetImage(file);
  await removeStoredImages(bouquet);

  const updated = await Bouquet.update(id, imageUrls);
  if (!updated) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, apiMessages.bouquetNotFound);
  }

  return updated;
}

export async function deleteBouquetPhoto(id) {
  const bouquet = await Bouquet.findByPk(id);
  if (!bouquet) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, apiMessages.bouquetNotFound);
  }

  await removeStoredImages(bouquet);

  const updated = await Bouquet.update(id, {
    img1x: DEFAULT_IMG_1X,
    img2x: DEFAULT_IMG_2X,
  });

  if (!updated) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, apiMessages.bouquetNotFound);
  }

  return updated;
}

export async function getBestSellers() {
  return Bouquet.findAll().then((items) => items.filter((item) => item.favorite));
}
