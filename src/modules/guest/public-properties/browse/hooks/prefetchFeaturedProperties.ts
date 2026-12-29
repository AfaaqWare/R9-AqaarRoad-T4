import { cookies } from "next/headers";
import { connection } from "next/server";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { ENV } from "@/config/env";
import { getAllPropertiesApi } from "@/shared/api/getAllProperiesApi";
import { queryKeys } from "@/shared/api/queryKeys";
import { FEATURED_PROPERTIES_QUERY_PARAMS } from "../data/featuredProperties.data";

export async function prefetchFeaturedProperties() {
  await connection();

  const cookieStore = await cookies();
  const token = cookieStore.get(ENV.ACCESS_TOKEN_KEY)?.value;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: queryKeys.properties.list(FEATURED_PROPERTIES_QUERY_PARAMS),
    queryFn: async () => {
      try {
        return await getAllPropertiesApi(
          FEATURED_PROPERTIES_QUERY_PARAMS,
          undefined,
          token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
        );
      } catch (error) {
        if (token && isAxiosError(error) && error.response?.status === 401) {
          return getAllPropertiesApi(FEATURED_PROPERTIES_QUERY_PARAMS);
        }
        throw error;
      }
    },
  });

  return dehydrate(queryClient);
}
