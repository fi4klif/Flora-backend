import { HTTP_STATUS } from "../constant/httpStatus.js";
import { asyncHandler } from "../helper/asyncHandler.js";
import * as feedbackModel from "../model/feedbackModel.js";

export const getFeedbackList = asyncHandler(async (_req, res) => {
  const feedback = feedbackModel.findAllFeedback();
  res.status(HTTP_STATUS.OK).json(feedback);
});
