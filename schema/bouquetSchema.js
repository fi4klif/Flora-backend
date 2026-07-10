import Joi from "joi";

export const getBouquetsQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  perPage: Joi.number().integer().min(1).default(10),
  sortBy: Joi.string().valid("price", "title", "createdAt").default("createdAt"),
  sortOrder: Joi.string().valid("asc", "desc").default("asc"),
});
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
  image: Joi.string().uri().optional(),
});

export const getBestsellers = async (req, res, next) => {
  try {
    const { page, perPage, sortBy, sortOrder } = req.query;
    const result = await bouquetModel.findAndCountAll({
      where: { favorite: true },
      limit: Number(perPage) || 10,
      offset: ((Number(page) || 1) - 1) * (Number(perPage) || 10),
      order: [[sortBy || "createdAt", sortOrder || "asc"]],
    });

    res.status(200).json({
      data: result.rows,
      meta: {
        total: result.count,
        page: Number(page) || 1,
        perPage: Number(perPage) || 10,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Schema for updating a bouquet (all fields optional)
export const updateBouquetSchema = Joi.object({
  title: Joi.string().trim().optional(),
  description: Joi.string().trim().allow("").optional(),
  price: Joi.number().positive().optional(),
  favorite: Joi.boolean().optional(),
  image: Joi.string().uri().optional(),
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
