import express from "express";

import { feedback as c } from "../../controller/index.js";
import { validateBody } from "../../helper/validateBody.js";
import { createFeedbackSchema, updateFeedbackSchema } from "../../schema/feedbackSchema.js";

const feedbackRouter = express.Router();

feedbackRouter.get("/", c.getFeedbackList);
feedbackRouter.get("/:id", c.getFeedbackById);
feedbackRouter.post("/", validateBody(createFeedbackSchema), c.createFeedback);
feedbackRouter.put("/:id", validateBody(updateFeedbackSchema), c.updateFeedback);
feedbackRouter.delete("/:id", c.deleteFeedback);

export default feedbackRouter;
