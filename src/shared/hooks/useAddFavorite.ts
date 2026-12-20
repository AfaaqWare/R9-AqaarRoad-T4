
import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { addFavoriteApi } from "@/shared/api/addFavoriteApi";

const useAddFavorite = () => {
  const queryClient = useQueryClient();

  return useApiMutation<string, Awaited<ReturnType<typeof addFavoriteApi>>>({
    mutationFn: addFavoriteApi,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["favorites"],
        });
      },
    },
  });
};

export default useAddFavorite;
