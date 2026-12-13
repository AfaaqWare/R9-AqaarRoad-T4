import { useApiQuery } from "@/shared/hooks/useApiQuery"
import { FavoritePropertiesResponse} from "../../types/types"
import getAllFavoritesApi from "../api/getAllFavoritesApi"

const useGetAllFavorites = () => {
 return useApiQuery<FavoritePropertiesResponse>({
    queryKey:["favorites"],
    queryFn:() =>getAllFavoritesApi(),
 })
}

export default useGetAllFavorites
