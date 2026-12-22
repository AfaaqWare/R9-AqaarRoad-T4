"use client";

import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/components/ui/button";
import { Text } from "@/shared/components/atoms/Text";
import type { PropertiesPaginationProps } from "../../types/types";
import { getVisiblePages } from "../../utils/utils";

export function PropertiesPagination({
  currentPage,
  totalPages,
  onPageChange,
}: PropertiesPaginationProps) {
  const t = useTranslations("properties.pagination");

  if (totalPages <= 1) return null;

  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="flex flex-wrap items-center justify-center gap-2 pt-6"
    >
      <Button
        type="button"
        variant="gold-outline"
        size="icon"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label={t("previous")}
        className="size-12 rounded-lg"
      >
        <ChevronRight className="size-4 ltr:rotate-180" strokeWidth={2} aria-hidden="true" />
      </Button>

      {pages.map((page, index) =>
        page === "ellipsis" ? (
          <Text
            key={`ellipsis-${index}`}
            as="span"
            tone="title"
            className="inline-flex size-12 items-end justify-center pb-2"
            aria-hidden="true"
          >
            ...
          </Text>
        ) : (
          <Button
            key={page}
            type="button"
            variant={page === currentPage ? "default" : "gold-outline"}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={cn(
              "size-12 rounded-lg text-base",
              page === currentPage ? "ds-shadow-sm font-bold" : "font-medium"
            )}
          >
            {page}
          </Button>
        )
      )}

      <Button
        type="button"
        variant="gold-outline"
        size="icon"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label={t("next")}
        className="size-12 rounded-lg"
      >
        <ChevronLeft className="size-4 ltr:rotate-180" strokeWidth={2} aria-hidden="true" />
      </Button>
    </nav>
  );
}
