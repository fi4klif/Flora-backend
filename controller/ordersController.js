import { HTTP_STATUS } from "../constant/httpStatus.js";
import { asyncHandler } from "../helper/asyncHandler.js";
import * as orderModel from "../model/orderModal.js";
import { apiMessages } from "../constant/messages.js";

export const getOrders = asyncHandler(async (req, res) => {
  const { sortBy = "createdAt", sortOrder = "asc" } = req.query;

  const orders = await orderModel.findAndCountAll({
    order: [[sortBy, sortOrder]],
  });
  res.status(HTTP_STATUS.OK).json(orders.rows);
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await orderModel.findByPk(req.params.id);
  if (!order) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Order not found" });
  }

  res.status(HTTP_STATUS.OK).json(order);
});

export const createOrder = asyncHandler(async (req, res) => {
  const order = await orderModel.create(req.validateBody);

  res.status(HTTP_STATUS.CREATED).json({
    message: apiMessages.orderCreated,
    order,
  });
});

export const updateOrder = asyncHandler(async (req, res) => {
  const order = await orderModel.update(req.params.id, req.validateBody);
  if (!order) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Order not found" });
  }

  res.status(HTTP_STATUS.OK).json({
    message: apiMessages.orderUpdated,
    order,
  });
});

export const deleteOrder = asyncHandler(async (req, res) => {
  const deleted = await orderModel.destroy(req.params.id);
  if (!deleted) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Order not found" });
  }

  res.status(HTTP_STATUS.OK).json({ message: apiMessages.orderDeleted });
});
