"use client";

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { useTranslations } from "next-intl";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { SortablePhotoTile } from "../molecules/SortablePhotoTile";
import { AddPhotoTile } from "../molecules/AddPhotoTile";
import { MAX_IMAGES } from "../../utils/constants";
import type { UploadedPhotosGridProps } from "@/modules/properties/types/addProperty.types";
import { List } from "@/shared/components/atoms/List";

export function UploadedPhotosGrid({
  photos,
  remainingSlots,
  onImagesReady,
  onRemove,
  onReorder,
}: UploadedPhotosGridProps) {
  const t = useTranslations("addProperty.stepThree.uploaded");
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (over && active.id !== over.id) onReorder(String(active.id), String(over.id));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-(--space-md)">
        <Title as="h3" size="2xs">
          {t("title", { count: photos.length, max: MAX_IMAGES })}
        </Title>
        <Text size="sm" weight="bold" className="text-(--color-text-gold)!">
          {t("reorderHint")}
        </Text>
      </div>

      <DndContext
        id="property-photos-dnd"
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={photos.map(p => p.id)} strategy={rectSortingStrategy}>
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
