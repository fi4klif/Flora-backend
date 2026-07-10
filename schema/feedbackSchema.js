import Joi from "joi";

import { commonJoiMessages } from "../constant/messages.js";

export const createFeedbackSchema = Joi.object({
  rating: Joi.number().integer().min(1).max(5).required().label("Rating"),
  text: Joi.string().trim().min(10).max(2000).required().label("Feedback text"),
  author: Joi.string().trim().min(2).max(100).required().label("Author"),
  location: Joi.string().trim().min(2).max(100).required().label("Location"),
}).messages(commonJoiMessages);

export const updateFeedbackSchema = Joi.object({
  rating: Joi.number().integer().min(1).max(5).label("Rating"),
  text: Joi.string().trim().min(10).max(2000).label("Feedback text"),
  author: Joi.string().trim().min(2).max(100).label("Author"),
  location: Joi.string().trim().min(2).max(100).label("Location"),
});

export const getFeedbackQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  perPage: Joi.number().integer().min(1).default(10),
  sortBy: Joi.string().valid("rating", "location", "createdAt").default("createdAt"),
  sortOrder: Joi.string().valid("asc", "desc").default("asc"),
})

  .min(1)
  .messages(commonJoiMessages);
