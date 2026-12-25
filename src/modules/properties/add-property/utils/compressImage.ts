import imageCompression from "browser-image-compression";
import { COMPRESSION_OPTIONS } from "./constants";

export async function compressImage(file: File): Promise<File> {
  const compressed = await imageCompression(file, COMPRESSION_OPTIONS);
  const name = file.name.replace(/\.\w+$/, ".webp");
  return new File([compressed], name, { type: "image/webp" });
}