
import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { removeFavoriteApi } from "@/shared/api/removeFavoriteApi";
import { queryKeys } from "@/shared/api/queryKeys";

const useRemoveFavorite = () => {
  const queryClient = useQueryClient();

  return useApiMutation<string, void>({
    mutationFn: removeFavoriteApi,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["favorites"],
        });
        queryClient.invalidateQueries({
          queryKey: queryKeys.properties.all,
        });
      },
    },
  });
};

export default useRemoveFavorite;
