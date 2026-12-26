import type imageCompression from "browser-image-compression";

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
  libURL: "/vendor/browser-image-compression.js", 
};

export const ADD_PROPERTY_ROUTES = {
  stepOne: "/add-property/step-1",
  stepTwo: "/add-property/step-2",
  stepFour: "/add-property/step-4",
} as const;

export const VIDEO_URL_INPUT_ID = "property-video-url";