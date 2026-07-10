import Joi from "joi";

import { commonJoiMessages } from "../constant/messages.js";

export const createOrderSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required().label("name"),
  phone: Joi.string().trim().min(10).max(30).required().label("phone"),
  address: Joi.string().trim().min(5).max(200).required().label("adress"),
  comment: Joi.string().trim().max(500).allow("").default("").label("comment"),
  productId: Joi.number().integer().positive().allow(null).default(null).label("product"),
}).messages(commonJoiMessages);

export const getOrderQuerySchema = Joi.object({
  sortBy: Joi.string().valid("productId", "address", "createdAt").default("createdAt"),
  sortOrder: Joi.string().valid("asc", "desc").default("asc"),
});
