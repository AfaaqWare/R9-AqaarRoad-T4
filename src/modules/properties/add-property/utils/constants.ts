import type imageCompression from "browser-image-compression";

// Step 3 (photos & media) limits. Used for both the UI text and the validation.
export const MIN_IMAGES = 5;
export const MAX_IMAGES = 20;
export const MAX_IMAGE_SIZE_MB = 10;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = {
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/webp": [".webp"],
} as const;


export const COMPRESSION_OPTIONS: Parameters<typeof imageCompression>[1] = {
  maxSizeMB: 1,
  maxWidthOrHeight: 1920,
  initialQuality: 0.8,
  fileType: "image/webp",
  useWebWorker: true,
};