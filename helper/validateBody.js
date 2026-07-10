import { HTTP_STATUS } from "../constant/httpStatus.js";
import { HttpError } from "../middleware/error.js";
import { formatJoiError } from "./formatJoiError.js";

export function validateBody(schema) {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    });

    if (error) {
      return next(new HttpError(HTTP_STATUS.BAD_REQUEST, formatJoiError(error)));
    }

    req.validateBody = value;

    return next();
  };
}
