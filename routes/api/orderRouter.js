import express from "express";

import { validateBody } from "../../helper/validateBody.js";
import { createOrderSchema } from "../../schema/createOrderSchema.js";
import { order as c } from "../../controller/index.js";

const orderRouter = express.Router();

orderRouter.get("/", c.getOrders);
orderRouter.get("/:id", c.getOrderById);
orderRouter.post("/", validateBody(createOrderSchema), c.createOrder);
orderRouter.put("/:id", validateBody(createOrderSchema), c.updateOrder);
orderRouter.delete("/:id", c.deleteOrder);

export default orderRouter;
