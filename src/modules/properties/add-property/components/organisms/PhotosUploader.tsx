"use client";

import { PhotoDropzone } from "../molecules/PhotoDropzone";
import { UploadedPhotosGrid } from "./UploadedPhotosGrid";
import { usePropertyPhotos } from "../../hooks/usePropertyPhotos";
import { MAX_IMAGES } from "../../utils/constants";

export function PhotosUploader() {
  const { photos, isRestoring, addPhotos, removePhoto, reorderPhotos } = usePropertyPhotos();
  const remainingSlots = isRestoring ? 0 : MAX_IMAGES - photos.length;

  return (
    <div className="flex flex-col gap-(--space-md)">
      <PhotoDropzone remainingSlots={remainingSlots} onImagesReady={addPhotos} />
      {photos.length > 0 && (
        <UploadedPhotosGrid
          photos={photos}
          remainingSlots={remainingSlots}
          onImagesReady={addPhotos}
          onRemove={removePhoto}
          onReorder={reorderPhotos}
        />
      )}
    </div>
  );
}