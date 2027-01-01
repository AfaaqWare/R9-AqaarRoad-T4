"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import ErrorState from "@/core/ui-states/ErrorState";
import { buttonVariants } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Text } from "@/shared/components/atoms/Text";
import { usePropertyDetails } from "../../hooks/usePropertyDetails";
import { PropertyDetailsSkeleton } from "../molecules/PropertyDetailsSkeleton";
import { PropertyGallery } from "./PropertyGallery";
import { PropertySummaryCard } from "./PropertySummaryCard";
import { PropertyDetailsTabs } from "./PropertyDetailsTabs";
import type { PropertyDetailsViewProps } from "../../types/propertyDetails.types";

export function PropertyDetailsView({ id }: PropertyDetailsViewProps) {
  const t = useTranslations("propertyDetails");
  const { data: property, isLoading, isError, refetch } = usePropertyDetails(id);

  if (isLoading) {
    return <PropertyDetailsSkeleton />;
  }

  if (isError || !property) {
    return (
      <ErrorState
        message={t("error.title")}
        retryLabel={t("error.retry")}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <main className="mx-auto w-full max-w-(--container-width) space-y-6 px-4 py-8">
      <nav aria-label={t("breadcrumb.ariaLabel")} className="flex justify-center">
        <ol className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-card px-4 py-1.5 text-sm">
          <li>
            <Link
              href="/properties"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("breadcrumb.properties")}
            </Link>
          </li>
          <li aria-hidden="true" className="text-muted-foreground">
            /
          </li>
          <li className="font-medium text-foreground" aria-current="page">
            {property.title}
          </li>
        </ol>
      </nav>

      <PropertyGallery
        media={property.media}
        title={property.title}
        status={property.listing.status}
      />

      <PropertySummaryCard property={property} />

      <PropertyDetailsTabs description={property.description} />

      <Card className="border-border bg-card shadow-xs">
        <CardContent className="flex flex-col items-center justify-between gap-4 p-5 sm:flex-row sm:p-6">
          <Text className="text-sm text-muted-foreground">
            {t("advisor.subtitle")}
          </Text>
          <Link href="/contact" className={buttonVariants({ variant: "secondary" })}>
            {t("advisor.contact")}
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
