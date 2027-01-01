import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { getLocale } from "next-intl/server";
import { queryKeys } from "@/shared/api/queryKeys";
import { getPropertyDetailsApi } from "@/modules/guest/public-properties/details/api/getPropertyDetailsApi";
import { PropertyDetailsView } from "@/modules/guest/public-properties/details/components/organisms/PropertyDetailsView";
import { PropertyDetailsSkeleton } from "@/modules/guest/public-properties/details/components/molecules/PropertyDetailsSkeleton";
import type { PropertyDetailsPageProps } from "@/modules/guest/public-properties/details/types/propertyDetails.types";

export async function generateMetadata({
  params,
}: PropertyDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const locale = await getLocale();

  try {
    const property = await getPropertyDetailsApi(id, locale);
    const primaryImage =
      property.media.find((m) => m.type === "Image" && m.isPrimary)?.url ??
      property.media.find((m) => m.type === "Image")?.url;

    return {
      title: `${property.title} | Aqar Road`,
      description: property.description ?? undefined,
      openGraph: {
        title: property.title,
        description: property.description ?? undefined,
        images: primaryImage ? [{ url: primaryImage }] : undefined,
      },
    };
  } catch {
    return {
      title: "Aqar Road",
    };
  }
}

async function PropertyDetailsContent({ params }: PropertyDetailsPageProps) {
  const { id } = await params;
  const locale = await getLocale();
  const queryClient = new QueryClient();

  try {
    await queryClient.fetchQuery({
      queryKey: queryKeys.properties.detail(id),
      queryFn: () => getPropertyDetailsApi(id, locale),
    });
  } catch (error) {
    if (
      isAxiosError(error) &&
      (error.response?.status === 404 || error.response?.status === 400)
    ) {
      notFound();
    }
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PropertyDetailsView id={id} />
    </HydrationBoundary>
  );
}

export default function PropertyDetailsPage({ params }: PropertyDetailsPageProps) {
  return (
    <Suspense fallback={<PropertyDetailsSkeleton />}>
      <PropertyDetailsContent params={params} />
    </Suspense>
  );
}
