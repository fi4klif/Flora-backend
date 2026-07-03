import Joi from "joi";

// Schema for creating a new bouquet
export const createBouquetSchema = Joi.object({
  title: Joi.string().trim().required().messages({
    "any.required": "Title is required",
    "string.empty": "Title cannot be empty",
  }),
  description: Joi.string().trim().allow("").optional(),
  price: Joi.number().positive().required().messages({
    "any.required": "Price is required",
    "number.positive": "Price must be a positive number",
  }),
  favorite: Joi.boolean().optional().default(false),
});

// Schema for updating a bouquet (all fields optional)
export const updateBouquetSchema = Joi.object({
  title: Joi.string().trim().optional(),
  description: Joi.string().trim().allow("").optional(),
  price: Joi.number().positive().optional(),
  favorite: Joi.boolean().optional(),
}).min(1); // At least one field must be provided

// Schema for updating favorite status
export const updateFavoriteBouquetSchema = Joi.object({
  favorite: Joi.boolean().required().messages({
    "any.required": "Favorite status is required",
  }),
});

// Schema for uploading photo (multipart validation)
export const uploadPhotoSchema = Joi.object({
  photoURL: Joi.string().optional(),
});
