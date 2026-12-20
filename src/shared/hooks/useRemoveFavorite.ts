
import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { removeFavoriteApi } from "@/shared/api/removeFavoriteApi";

const useRemoveFavorite = () => {
  const queryClient = useQueryClient();

  return useApiMutation<string, void>({
    mutationFn: removeFavoriteApi,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["favorites"],
        });
      },
    },
  });
};

export default useRemoveFavorite;
