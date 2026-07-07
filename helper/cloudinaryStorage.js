import { Readable } from "node:stream";

import cloudinary from "../config/cloudinary.js";
import config from "../envConfig.js";
import { HttpError } from "../middleware/error.js";
import { HTTP_STATUS } from "../constant/httpStatus.js";
import { apiMessages } from "../constant/messages.js";

export const DEFAULT_IMG_1X = "/image/default-bouquet@1x.jpg";
export const DEFAULT_IMG_2X = "/image/default-bouquet@2x.webp";

function assertCloudinaryConfigured() {
  const { cloudName, apiKey, apiSecret } = config.cloudinary;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new HttpError(HTTP_STATUS.INTERNAL_SERVER_ERROR, apiMessages.cloudinaryNotConfigured);
  }
}

export function isCloudinaryUrl(url) {
  return typeof url === "string" && url.includes("res.cloudinary.com");
}

export function extractPublicId(imageUrl) {
  if (!isCloudinaryUrl(imageUrl)) {
    return null;
  }

  try {
    return cloudinary.utils.extractPublicId(imageUrl);
  } catch {
    return null;
  }
}

export function getResponsiveImageUrls(publicId) {
  return {
    img1x: cloudinary.url(publicId, {
      secure: true,
      transformation: [{ width: 400, crop: "scale", fetch_format: "auto", quality: "auto" }],
    }),
    img2x: cloudinary.url(publicId, {
      secure: true,
      transformation: [{ width: 800, crop: "scale", fetch_format: "auto", quality: "auto" }],
    }),
  };
}

export function uploadImage(file) {
  assertCloudinaryConfigured();

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: config.cloudinary.folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result);
      }
    );

    Readable.from(file.buffer).pipe(uploadStream);
  });
}

export async function deleteImagesByUrls(imageUrls) {
  assertCloudinaryConfigured();

  const publicIds = [
    ...new Set(
      imageUrls
        .map((url) => extractPublicId(url))
        .filter(Boolean)
    ),
  ];

  await Promise.all(
    publicIds.map((publicId) =>
      cloudinary.uploader.destroy(publicId).catch((error) => {
        console.error(`Cloudinary delete failed for ${publicId}:`, error.message);
      })
    )
  );
}

export async function uploadBouquetImage(file) {
  const result = await uploadImage(file);
  return getResponsiveImageUrls(result.public_id);
}
