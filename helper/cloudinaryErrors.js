import config from "../envConfig.js";
import { apiMessages } from "../constant/messages.js";

export function getCloudinaryErrorMessage(error) {
  const message = error?.message ?? "";

  if (message.includes("Invalid cloud_name")) {
    return apiMessages.cloudinaryInvalidCloudName;
  }

  if (message.includes("Invalid api_key") || message.includes("Invalid API Key")) {
    return apiMessages.cloudinaryInvalidCredentials;
  }

  if (message.includes("Invalid Signature") || message.includes("api_secret")) {
    return apiMessages.cloudinaryInvalidCredentials;
  }

  if (config.nodeEnv === "development" && message) {
    return message;
  }

  return apiMessages.photoUploadError;
}

export function isCloudinaryError(error) {
  return Boolean(error?.http_code || error?.name === "CloudinaryError");
}
