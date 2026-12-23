"use client";

import { useState } from "react";
import { PhotoDropzone } from "../molecules/PhotoDropzone";
import { MAX_IMAGES } from "../../utils/constants";

export function PhotosUploader() {
  const [photos, setPhotos] = useState<File[]>([]);

  return (
    <PhotoDropzone
      remainingSlots={MAX_IMAGES - photos.length}
      onImagesReady={(files) => setPhotos((prev) => [...prev, ...files])}
    />
  );
}