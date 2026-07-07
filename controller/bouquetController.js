import * as bouquetService from "../service/bouquetService.js";
import { HTTP_STATUS } from "../constant/httpStatus.js";
import { apiMessages } from "../constant/messages.js";

export const getAllBouquets = async (req, res, next) => {
  try {
    const bouquets = await bouquetService.getAllBouquets();
    res.status(HTTP_STATUS.OK).json(bouquets);
  } catch (error) {
    next(error);
  }
};

export const getBestSellers = async (req, res, next) => {
  try {
    const bestsellers = await bouquetService.getBestSellers();
    res.status(HTTP_STATUS.OK).json(bestsellers);
  } catch (error) {
    next(error);
  }
};

export const getBouquetById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bouquet = await bouquetService.getBouquetById(id);
    res.status(HTTP_STATUS.OK).json(bouquet);
  } catch (error) {
    next(error);
  }
};

export const createBouquet = async (req, res, next) => {
  try {
    const data = req.validateBody;
    const bouquet = await bouquetService.createBouquet(data, req.file);
    res.status(HTTP_STATUS.CREATED).json(bouquet);
  } catch (error) {
    next(error);
  }
};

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

export const deleteBouquet = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await bouquetService.deleteBouquet(id);
    res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    next(error);
  }
};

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

export const updateBouquetPhoto = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: apiMessages.photoRequired,
      });
    }

    const bouquet = await bouquetService.uploadBouquetPhoto(id, req.file);
    res.status(HTTP_STATUS.OK).json({
      message: apiMessages.photoUploaded,
      bouquet,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBouquetPhoto = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bouquet = await bouquetService.deleteBouquetPhoto(id);
    res.status(HTTP_STATUS.OK).json({
      message: apiMessages.photoDeleted,
      bouquet,
    });
  } catch (error) {
    next(error);
  }
};
