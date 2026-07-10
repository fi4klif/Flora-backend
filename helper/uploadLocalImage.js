import path from "path";
import fs from "fs";
import cloudinary from "../config/cloudinary.js";

/**
 *
 * @param {string} imagePath
 * @param {string} title
 * @returns {Promise<string>}
 */
export const uploadLocalImage = async (imagePath, title) => {
  const localFilePath = path.join(process.cwd(), "public", imagePath);
  let finalImageUrl = imagePath;

  if (fs.existsSync(localFilePath)) {
    try {
      console.log(`⏳ Load: ${title}...`);

      const fileName = path.parse(imagePath).name;

      const result = await cloudinary.uploader.upload(localFilePath, {
        folder: "flora",
        public_id: fileName,
        overwrite: true,
      });

      const parts = result.secure_url.split("/upload/");
      finalImageUrl = `${parts[0]}/upload/f_auto,q_auto/${parts[1]}`;
    } catch (error) {
      console.error(`❌ Error Cloudinary for ${title}:`, error.message);
    }
  } else {
    console.warn(`⚠️ Local image don't find: ${localFilePath}`);
  }

  return finalImageUrl;
};
