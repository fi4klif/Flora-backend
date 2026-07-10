import bouquetModel from "../model/bouquetModel.js";
import { HttpError } from "../middleware/error.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

export const getAllBouquets = async (req, res, next) => {
  try {
    const { page = 1, perPage = 10, sortBy = "createdAt", sortOrder = "asc" } = req.query;
    const limit = Number(perPage);
    const offset = (Number(page) - 1) * limit;

    const result = await bouquetModel.findAndCountAll({
      limit,
      offset,
      order: [[sortBy, sortOrder]],
    });

    res.status(200).json({
      data: result.rows,
      meta: {
        total: result.count,
        page: Number(page),
        perPage: limit,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getBestsellers = async (req, res, next) => {
  try {
    const { page = 1, perPage = 10, sortBy = "createdAt", sortOrder = "asc" } = req.query;
    const limit = Number(perPage);
    const offset = (Number(page) - 1) * limit;
    const result = await bouquetModel.findAndCountAll({
      where: { favorite: true },
      limit,
      offset,
      order: [[sortBy, sortOrder]],
    });

    res.status(200).json({
      data: result.rows,
      meta: {
        total: result.count,
        page: Number(page),
        perPage: limit,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getBouquetById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const result = await bouquetModel.findByPk(id);
    if (!result) {
      return next(new HttpError(404, "Букет не знайдено"));
    }
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const createBouquet = async (req, res, next) => {
  try {
    const { title, description, price, favorite, image } = req.body;

    const result = await bouquetModel.create({
      title,
      description,
      price,
      favorite,
      image,
    });

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const updateBouquet = async (req, res, next) => {
  const { id } = req.params;
  try {
    const result = await bouquetModel.update(id, req.body);
    if (!result) {
      return next(new HttpError(404, "Букет не знайдено"));
    }
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteBouquet = async (req, res, next) => {
  const { id } = req.params;
  try {
    const result = await bouquetModel.destroy(id);
    if (!result) {
      return next(new HttpError(404, "Букет не знайдено"));
    }
    res.status(200).json({ message: "Букет видалено" });
  } catch (error) {
    next(error);
  }
};

export const uploadPhoto = async (req, res, next) => {
  const { id } = req.params;

  if (!req.file) {
    return next(new HttpError(400, "Файл не знайдено у запиті"));
  }

  try {
    const uploadFromBuffer = (fileBuffer) => {
      return new Promise((resolve, reject) => {
        let cld_upload_stream = cloudinary.uploader.upload_stream({ folder: "flora" }, (error, result) => {
          if (result) {
            resolve(result);
          } else {
            reject(error);
          }
        });
        streamifier.createReadStream(fileBuffer).pipe(cld_upload_stream);
      });
    };

    const result = await uploadFromBuffer(req.file.buffer);
    const parts = result.secure_url.split("/upload/");
    const optimizedUrl = `${parts[0]}/upload/f_auto,q_auto/${parts[1]}`;
    const updatedBouquet = await bouquetModel.update(id, { image: optimizedUrl });

    if (!updatedBouquet) {
      return next(new HttpError(404, "Букет не знайдено"));
    }

    res.status(200).json(updatedBouquet);
  } catch (error) {
    console.error("Помилка завантаження в Cloudinary:", error);
    next(new HttpError(500, "Помилка сервера при збереженні фото"));
  }
};
