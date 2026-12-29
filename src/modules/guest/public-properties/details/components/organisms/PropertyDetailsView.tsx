"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { AlertCircle } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { usePropertyDetails } from "../../hooks/usePropertyDetails";
import { PropertyDetailsSkeleton } from "../molecules/PropertyDetailsSkeleton";
import { PropertyGallery } from "./PropertyGallery";
import { PropertySummaryCard } from "./PropertySummaryCard";
import { PropertyDetailsTabs } from "./PropertyDetailsTabs";

interface PropertyDetailsViewProps {
  id: string;
}

export function PropertyDetailsView({ id }: PropertyDetailsViewProps) {
  const t = useTranslations("propertyDetails");
  const { data: property, isLoading, isError, refetch } = usePropertyDetails(id);

  if (isLoading) {
    return <PropertyDetailsSkeleton />;
  }

  if (isError || !property) {
    return (
      <div className="mx-auto flex w-full max-w-(--container-width) flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <AlertCircle className="h-10 w-10 text-destructive" />
        <p className="text-base font-medium text-foreground">{t("error.title")}</p>
        <Button type="button" variant="outline" onClick={() => refetch()}>
          {t("error.retry")}
        </Button>
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-(--container-width) space-y-6 px-4 py-8">
      <nav aria-label={t("breadcrumb.ariaLabel")} className="flex justify-center">
        <ol className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-card px-4 py-1.5 text-sm">
          <li>
            <Link href="/properties" className="text-muted-foreground transition-colors hover:text-foreground">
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
    </main>
  );
}
