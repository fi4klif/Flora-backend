import { HTTP_STATUS } from "../constant/httpStatus.js";
import { asyncHandler } from "../helper/asyncHandler.js";
import * as orderModel from "../model/orderModal.js";

export const createOrder = asyncHandler(async (req, res) => {
  const order = orderModel.create(req.validatorBody);

  res.status(HTTP_STATUS.CREATED).json({
    message: apiMessages.orerCreated,
    order,
  });
});
