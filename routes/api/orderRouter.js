import express from "express";
import { validateBody } from "../../helper/validateBody.js";
import { validateQuery } from "../../helper/validateQuery.js";
import { createOrderSchema, getOrderQuerySchema } from "../../schema/createOrderSchema.js";
import { order as c } from "../../controller/index.js";
import isValidId from "../../middleware/isValidId.js";

const orderRouter = express.Router();

orderRouter.get("/", validateQuery(getOrderQuerySchema), c.getOrders);
orderRouter.get("/:id", isValidId, c.getOrderById);
orderRouter.post("/", validateBody(createOrderSchema), c.createOrder);
orderRouter.put("/:id", isValidId, validateBody(createOrderSchema), c.updateOrder);
orderRouter.delete("/:id", isValidId, c.deleteOrder);

export default orderRouter;
