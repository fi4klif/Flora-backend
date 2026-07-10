import express from "express";
import upload from "../../helper/multerConfig.js";
import {
  getAllBouquets,
  getBestsellers,
  getBouquetById,
  createBouquet,
  updateBouquet,
  deleteBouquet,
  uploadPhoto,
} from "../../controller/bouquetController.js";

import { validateBody } from "../../helper/validateBody.js";
import { createBouquetSchema, updateBouquetSchema, getBouquetsQuerySchema } from "../../schema/bouquetSchema.js";
import isValidId from "../../middleware/isValidId.js";
import { validateQuery } from "../../helper/validateQuery.js";

const bouquetRouter = express.Router();

bouquetRouter.get("/", validateQuery(getBouquetsQuerySchema), getAllBouquets);
bouquetRouter.get("/bestsellers", validateQuery(getBouquetsQuerySchema), getBestsellers);
bouquetRouter.get("/:id", isValidId, getBouquetById);

bouquetRouter.post("/", validateBody(createBouquetSchema), createBouquet);
bouquetRouter.put("/:id", isValidId, validateBody(updateBouquetSchema), updateBouquet);
bouquetRouter.patch("/:id/favorite", isValidId, updateBouquet);
bouquetRouter.patch("/:id/image", isValidId, upload.single("image"), uploadPhoto);
bouquetRouter.delete("/:id", isValidId, deleteBouquet);

export default bouquetRouter;
