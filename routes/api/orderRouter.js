import { validateBody } from "../../helper/validateBody.js";
import { createOrderSchema } from "../../schema/createOrderSchema.js";
import { order as c } from "../../controller/index.js";
import { createRouter } from "../../helper/createRouter.js";

const orderRouterOprions = [
  { method: "post", route: "/", middleware: validateBody(createOrderSchema), controller: c.createOrder },
];

const orderRouter = createRouter({ options: orderRouterOprions });
orderRouter.setRouter();

export default orderRouter.router;
