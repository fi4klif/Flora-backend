import { HTTP_STATUS } from "../constant/httpStatus.js";
import { HttpError } from "./error.js";
import { apiMessages } from "../constant/messages.js";
import { getCloudinaryErrorMessage, isCloudinaryError } from "../helper/cloudinaryErrors.js";
import config from "../envConfig.js";

export function errorHandler(err, req, res, next) {
  if (config.nodeEnv === "development") {
    console.error("Error:", err.message, err.http_code ? `(http_code: ${err.http_code})` : "");
  } else {
    console.error("Error:", err.message);
  }

  // Handle Joi validation errors
  if (err.isJoi) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: err.message,
      errors: err.details,
    });
  }

  // Handle HttpError
  if (err instanceof HttpError) {
    return res.status(err.status).json({
      message: err.message,
    });
  }

  // Handle multer errors
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: apiMessages.fileTooLarge,
    });
  }

  if (err.message.includes("Only image files are allowed")) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: apiMessages.invalidImageType,
    });
  }

  if (isCloudinaryError(err)) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: getCloudinaryErrorMessage(err),
    });
  }

  // Handle Sequelize errors
  if (err.name === "SequelizeValidationError") {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: "Validation error",
      errors: err.errors.map((e) => ({
        field: e.path,
        message: e.message,
      })),
    });
  }

  if (err.name === "SequelizeUniqueConstraintError") {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: "This value already exists",
    });
  }

  // Default error response
  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    message: "Internal server error",
  });
}

export function notFoundHandler(req, res) {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    message: "Route not found",
  });
}
