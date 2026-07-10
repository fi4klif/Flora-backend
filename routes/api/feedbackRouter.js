import express from "express";
import { feedback as c } from "../../controller/index.js";
import { validateBody } from "../../helper/validateBody.js";
import { validateQuery } from "../../helper/validateQuery.js";
import { createFeedbackSchema, updateFeedbackSchema, getFeedbackQuerySchema } from "../../schema/feedbackSchema.js";
import isValidId from "../../middleware/isValidId.js";

const feedbackRouter = express.Router();

feedbackRouter.get("/", validateQuery(getFeedbackQuerySchema), c.getFeedbackList);
feedbackRouter.get("/:id", isValidId, c.getFeedbackById);
feedbackRouter.post("/", validateBody(createFeedbackSchema), c.createFeedback);
feedbackRouter.put("/:id", isValidId, validateBody(updateFeedbackSchema), c.updateFeedback);
feedbackRouter.delete("/:id", isValidId, c.deleteFeedback);

export default feedbackRouter;
