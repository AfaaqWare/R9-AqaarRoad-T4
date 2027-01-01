"use client";

import { useMemo, useState } from "react";
import NextImage from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";
import { FALLBACK_PROPERTY_IMAGE } from "../../data/propertyDetails.constants";
import type { PropertyGalleryProps } from "../../types/propertyDetails.types";

export function PropertyGallery({ media, title, status }: PropertyGalleryProps) {
  const t = useTranslations("propertyDetails");

  const images = useMemo(() => {
    const filtered = media
      .filter((item) => item.type === "Image" && item.url)
      .sort((a, b) => {
        if (a.isPrimary !== b.isPrimary) return a.isPrimary ? -1 : 1;
        return a.sortOrder - b.sortOrder;
      });
    return filtered.length > 0
      ? filtered
      : [
          {
            id: "fallback",
            url: FALLBACK_PROPERTY_IMAGE,
            isPrimary: true,
            sortOrder: 0,
            type: "Image",
            contentType: "image/webp",
          },
        ];
  }, [media]);

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];
  const hasMultiple = images.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const statusKey = `status.${status.toLowerCase()}`;
  const statusLabel = t.has(statusKey) ? t(statusKey) : status;

  return (
    <section aria-label={t("gallery.ariaLabel")} className="space-y-4">
      <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl border border-border bg-muted md:aspect-21/9">
        <NextImage
          src={activeImage.url}
          alt={`${title} - ${safeIndex + 1}`}
          fill
          priority
          sizes="(min-width: 1280px) 1200px, (min-width: 768px) 90vw, 100vw"
          className="object-cover"
        />
        {status ? (
          <Badge className="absolute top-4 end-4 bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground shadow-sm">
            {statusLabel}
          </Badge>
        ) : null}
      </div>

      {hasMultiple ? (
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handlePrev}
            aria-label={t("gallery.previous")}
            className="hidden h-9 w-9 shrink-0 rounded-full sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4 ltr:rotate-180 rtl:rotate-0" />
          </Button>

          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {images.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${t("gallery.thumbnail")} ${idx + 1}`}
                aria-current={idx === safeIndex ? "true" : undefined}
                className={cn(
                  "relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-16 sm:w-24",
                  idx === safeIndex
                    ? "border-secondary ring-2 ring-secondary/20"
                    : "border-transparent opacity-70 hover:opacity-100"
                )}
              >
                <NextImage
                  src={img.url}
                  alt={`${title} ${idx + 1}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleNext}
            aria-label={t("gallery.next")}
            className="hidden h-9 w-9 shrink-0 rounded-full sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4 ltr:rotate-180 rtl:rotate-0" />
          </Button>
        </div>
      ) : null}
    </section>
  );
}
