import { HTTP_STATUS } from "../constant/httpStatus.js";
import { asyncHandler } from "../helper/asyncHandler.js";
import * as feedbackModel from "../model/feedbackModel.js";

export const getFeedbackList = asyncHandler(async (req, res) => {
  const { page = 1, perPage = 10, sortBy = "createdAt", sortOrder = "desc" } = req.query;

  const limit = Number(perPage);
  const offset = (Number(page) - 1) * limit;

  const result = await feedbackModel.findAndCountAll({
    limit,
    offset,
    order: [[sortBy, sortOrder]],
  });

  return res.status(HTTP_STATUS.OK).json({
    data: result.rows,
    meta: {
      total: result.count,
      page: Number(page),
      perPage: limit,
    },
  });
});

export const getFeedbackById = asyncHandler(async (req, res) => {
  const feedback = await feedbackModel.findByPk(req.params.id);
  if (!feedback) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Feedback not found" });
  }

  res.status(HTTP_STATUS.OK).json(feedback);
});

export const createFeedback = asyncHandler(async (req, res) => {
  const feedback = await feedbackModel.create(req.validateBody);
  res.status(HTTP_STATUS.CREATED).json(feedback);
});

export const updateFeedback = asyncHandler(async (req, res) => {
  const feedback = await feedbackModel.update(req.params.id, req.validateBody);
  if (!feedback) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Feedback not found" });
  }

  res.status(HTTP_STATUS.OK).json(feedback);
});

export const deleteFeedback = asyncHandler(async (req, res) => {
  const deleted = await feedbackModel.destroy(req.params.id);
  if (!deleted) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Feedback not found" });
  }

  res.status(HTTP_STATUS.OK).json({ message: "Feedback deleted successfully" });
});
