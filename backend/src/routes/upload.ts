import express, { Request, Response } from "express";
import multer from "multer";
import path from "path";
import { uploadImageToGCS } from "../services/gcsUploader";

const router = express.Router();

const MAX_SIZE = 10 * 1024 * 1024; // 10MB

// These are common MIME types but not always reliable (e.g., curl or Safari)
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/x-avif",
  "image/x-webp",
  "application/octet-stream"
];

const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const isAllowedMime = ALLOWED_MIME_TYPES.includes(file.mimetype);
    const isAllowedExt = ALLOWED_EXTENSIONS.includes(ext);

    if (isAllowedMime || isAllowedExt) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type"));
    }
  },
});

router.post("/", upload.single("file"), async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded" });
      return;
    }

    const slug = req.body.slug || "uploaded";
    const publicUrl = await uploadImageToGCS(req.file, slug);

    res.status(200).json({ url: publicUrl });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Failed to upload image" });
  }
});

export default router;
