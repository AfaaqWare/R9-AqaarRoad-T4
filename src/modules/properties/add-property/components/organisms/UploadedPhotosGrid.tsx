"use client";

import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { useTranslations } from "next-intl";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { List } from "@/shared/components/atoms/List";
import { SortablePhotoTile } from "../molecules/SortablePhotoTile";
import { AddPhotoTile } from "../molecules/AddPhotoTile";
import { usePhotosDnd } from "../../hooks/usePhotosDnd";
import { MAX_IMAGES } from "../../utils/constants";
import type { UploadedPhotosGridProps } from "@/modules/properties/types/addProperty.types";

export function UploadedPhotosGrid({
  photos,
  remainingSlots,
  onImagesReady,
  onRemove,
  onReorder,
}: UploadedPhotosGridProps) {
  const t = useTranslations("addProperty.stepThree.uploaded");
  const { sensors, itemIds, handleDragEnd, accessibility } = usePhotosDnd({ photos, onReorder });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-(--space-md)">
        <Title as="h3" size="2xs">
          {t("title", { count: photos.length, max: MAX_IMAGES })}
        </Title>
        <Text size="sm" weight="bold" tone="goldText">
          {t("reorderHint")}
        </Text>
      </div>

      <DndContext
        id="property-photos-dnd"
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        accessibility={accessibility}
      >
        <SortableContext items={itemIds} strategy={rectSortingStrategy}>
          <List
            items={photos}
            getKey={photo => photo.id}
            renderItem={(photo, index) => (
              <SortablePhotoTile
                photo={photo}
                index={index}
                isPrimary={index === 0}
                onRemove={onRemove}
              />
            )}
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {remainingSlots > 0 && (
              <li>
                <AddPhotoTile remainingSlots={remainingSlots} onImagesReady={onImagesReady} />
              </li>
            )}
          </List>
        </SortableContext>
      </DndContext>
    </div>
  );
}
