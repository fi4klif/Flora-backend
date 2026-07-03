import * as bouquetService from "../service/bouquetService.js";
import { HTTP_STATUS } from "../constant/httpStatus.js";

// Get all bouquets
export const getAllBouquets = async (req, res, next) => {
  try {
    const bouquets = await bouquetService.getAllBouquets();
    res.status(HTTP_STATUS.OK).json(bouquets);
  } catch (error) {
    next(error);
  }
};

// Get bouquet by ID
export const getBouquetById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bouquet = await bouquetService.getBouquetById(id);
    res.status(HTTP_STATUS.OK).json(bouquet);
  } catch (error) {
    next(error);
  }
};

// Create bouquet
export const createBouquet = async (req, res, next) => {
  try {
    const data = req.validateBody;
    const bouquet = await bouquetService.createBouquet(data);
    res.status(HTTP_STATUS.CREATED).json(bouquet);
  } catch (error) {
    next(error);
  }
};

// Update bouquet
export const updateBouquet = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.validateBody;
    const bouquet = await bouquetService.updateBouquet(id, data);
    res.status(HTTP_STATUS.OK).json(bouquet);
  } catch (error) {
    next(error);
  }
};

// Delete bouquet
export const deleteBouquet = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await bouquetService.deleteBouquet(id);
    res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    next(error);
  }
};

// Update favorite status
export const updateFavoriteBouquet = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { favorite } = req.validateBody;
    const bouquet = await bouquetService.updateFavoriteBouquet(id, favorite);
    res.status(HTTP_STATUS.OK).json(bouquet);
  } catch (error) {
    next(error);
  }
};

// Update bouquet photo
export const updateBouquetPhoto = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: "Photo file is required",
      });
    }

    const photoURL = `/photos/${req.file.filename}`;
    const bouquet = await bouquetService.updateBouquetPhoto(id, photoURL);
    res.status(HTTP_STATUS.OK).json(bouquet);
  } catch (error) {
    next(error);
  }
};
