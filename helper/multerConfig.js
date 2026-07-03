import multer from "multer";
import path from "node:path";
import fs from "node:fs";
import config from "../envConfig.js";

// Ensure directories exist
const tempDir = config.uploadDirs.temp;
const publicDir = config.uploadDirs.public;

if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Storage configuration for temp folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, tempDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    cb(null, `${name}-${uniqueSuffix}${ext}`);
  },
});

// File filter to accept only images
const fileFilter = (req, file, cb) => {
  const allowedMimes = ["image/jpeg", "image/png", "image/gif", "image/webp"];

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

// Multer middleware
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

// Helper function to move file from temp to public
export function moveFileToPublic(tempFilePath, publicFileName) {
  const source = tempFilePath;
  const destination = path.join(publicDir, publicFileName);

  try {
    fs.renameSync(source, destination);
    return `/photos/${publicFileName}`;
  } catch (error) {
    console.error("Error moving file:", error);
    throw error;
  }
}

// Helper function to delete file from public
export function deletePhotoFile(photoURL) {
  if (!photoURL || !photoURL.startsWith("/photos/")) {
    return;
  }

  const fileName = photoURL.replace("/photos/", "");
  const filePath = path.join(publicDir, fileName);

  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    console.error("Error deleting file:", error);
  }
}

export default upload;
