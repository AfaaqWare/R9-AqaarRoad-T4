import { Suspense } from "react";
import { notFound } from "next/navigation";
import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { getLocale } from "next-intl/server";
import { queryKeys } from "@/shared/api/queryKeys";
import { getPropertyDetailsApi } from "@/modules/guest/public-properties/details/api/getPropertyDetailsApi";
import { PropertyDetailsView } from "@/modules/guest/public-properties/details/components/organisms/PropertyDetailsView";
import { PropertyDetailsSkeleton } from "@/modules/guest/public-properties/details/components/molecules/PropertyDetailsSkeleton";

interface PropertyDetailsPageProps {
  params: Promise<{ id: string }>;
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
