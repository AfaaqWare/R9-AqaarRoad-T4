import { useApiQuery } from "@/shared/hooks/useApiQuery"
import { FavoritesResponse} from "../types/types"
import getAllFavoritesApi from "../api/getAllFavoritesApi"

const useGetAllFavorites = () => {
 return useApiQuery<FavoritesResponse>({
    queryKey:["favorites"],
    queryFn:() =>getAllFavoritesApi(),
 })
}

export default useGetAllFavorites
