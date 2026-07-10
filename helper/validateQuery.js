import Joi from "joi";
import { HttpError } from "../middleware/error.js";
import { formatJoiError } from "./formatJoiError.js";
import { HTTP_STATUS } from "../constant/httpStatus.js";

export function validateQuery(schema) {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req.query, {
      abortEarly: false,
      allowUnknown: true,
      convert: true,
    });
    if (error) {
      return next(new HttpError(HTTP_STATUS.BAD_REQUEST, formatJoiError(error)));
    }

    req.query = value;
    next();
  };
}
