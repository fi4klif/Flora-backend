import { HTTP_STATUS } from "../constant/httpStatus.js";
import { asyncHandler } from "../helper/asyncHandler.js";
import * as feedbackModel from "../model/feedbackModel.js";

export const getFeedbackList = asyncHandler(async (_req, res) => {
  const feedback = await feedbackModel.findAll();
  res.status(HTTP_STATUS.OK).json(feedback);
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
