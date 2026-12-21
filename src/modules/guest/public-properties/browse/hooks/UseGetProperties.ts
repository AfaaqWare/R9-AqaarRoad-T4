
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { PropertiesResponse } from "../../../types/types";
import getPropertiesApi from "../api/GetPropertiesApi";


const propertyTypeIds = [
  "a1000000-0000-0000-0000-000000000009", // Land
  "a1000000-0000-0000-0000-000000000013", // Commercial
  "a1000000-0000-0000-0000-000000000010", // Office
  "a1000000-0000-0000-0000-000000000011", // Shop
  "a1000000-0000-0000-0000-000000000008", // Studio
];

const useGetProperties = () => {
  return useApiQuery<PropertiesResponse>({
    queryKey: ["properties", "all-types"],
    queryFn: async () => {
      console.log("Starting properties requests");

      const responses = await Promise.all(
        propertyTypeIds.map(async (id) => {
          try {
            const response = await getPropertiesApi(id);

            console.log("SUCCESS:", {
              id,
              items: response.items,
              count: response.items?.length,
              totalCount: response.totalCount,
            });

            return response;
          } catch (error) {
            console.error("REQUEST FAILED:", id, error);
            throw error;
          }
        })
      );

      return {
        items: responses.flatMap((response) => response.items ?? []),
        page: 1,
        pageSize: responses.reduce(
          (total, response) => total + response.pageSize,
          0
        ),
        totalCount: responses.reduce(
          (total, response) => total + response.totalCount,
          0
        ),
        totalPages: 1,
      };
    },
  });
};

export default useGetProperties;
