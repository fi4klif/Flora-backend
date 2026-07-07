import express from "express";
import * as bouquetController from "../../controller/bouquetController.js";
import { validateBody } from "../../helper/validateBody.js";
import upload from "../../helper/multerConfig.js";
import { createBouquetSchema, updateBouquetSchema, updateFavoriteBouquetSchema } from "../../schema/bouquetSchema.js";

const bouquetRouter = express.Router();

// GET /api/bouquets - Get all bouquets
bouquetRouter.get("/", bouquetController.getAllBouquets);

// GET /api/bouquets/bestsellers - Get bestsellers
bouquetRouter.get("/bestsellers", bouquetController.getBestSellers);
bouquetRouter.get("/top-sellers", bouquetController.getBestSellers);

// GET /api/bouquets/:id - Get bouquet by ID
bouquetRouter.get("/:id", bouquetController.getBouquetById);

// POST /api/bouquets - Create new bouquet (optional photo via multipart field "photo")
bouquetRouter.post("/", upload.single("photo"), validateBody(createBouquetSchema), bouquetController.createBouquet);

// PUT /api/bouquets/:id - Update bouquet
bouquetRouter.put("/:id", validateBody(updateBouquetSchema), bouquetController.updateBouquet);

// PATCH /api/bouquets/:id/favorite - Update favorite status
bouquetRouter.patch(
  "/:id/favorite",
  validateBody(updateFavoriteBouquetSchema),
  bouquetController.updateFavoriteBouquet
);

// PATCH /api/bouquets/:id/photo - Upload or replace bouquet photo
bouquetRouter.patch("/:id/photo", upload.single("photo"), bouquetController.updateBouquetPhoto);

// DELETE /api/bouquets/:id/photo - Remove bouquet photo from Cloudinary
bouquetRouter.delete("/:id/photo", bouquetController.deleteBouquetPhoto);

// DELETE /api/bouquets/:id - Delete bouquet
bouquetRouter.delete("/:id", bouquetController.deleteBouquet);

export default bouquetRouter;
