import { feedback as c } from "../../controller/index.js";
import { createRouter } from "../../helper/createRouter.js";

const feedbackRouteOptions = [
  {
    method: "get",
    route: "/",
    middlewares: [],
    controller: c.getFeedbackList,
  },
];

const feedbackRouter = createRouter({ options: feedbackRouteOptions });
feedbackRouter.setRouter();

export default feedbackRouter.router;
