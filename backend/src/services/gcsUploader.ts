import { Storage } from "@google-cloud/storage";
import path from "path";
import type { Express } from "express"; // Correct typing for Multer file

const storage = new Storage(); // Uses ADC or GOOGLE_APPLICATION_CREDENTIALS
const bucketName = process.env.GCS_BUCKET_NAME || "thymos-assets";
const bucket = storage.bucket(bucketName);

export const uploadImageToGCS = async (
  file: Express.Multer.File,
  slug: string
): Promise<string> => {
  const timestamp = Date.now();
  const ext = path.extname(file.originalname);
  const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "").toLowerCase(); // sanitize
  const destination = `landing-images/${safeSlug}_${timestamp}${ext}`;

  const blob = bucket.file(destination);
  const stream = blob.createWriteStream({
    resumable: false,
    contentType: file.mimetype,
    metadata: {
      cacheControl: "public, max-age=31536000",
    },
  });

  return new Promise<string>((resolve, reject) => {
    stream.on("error", (err) => {
      console.error("GCS upload error:", err);
      reject(err);
    });

    stream.on("finish", () => {
      const publicUrl = `https://storage.googleapis.com/${bucketName}/${destination}`;
      resolve(publicUrl);
    });

    stream.end(file.buffer);
  });
};
