import apiClient from "@/services/ApiClient"
import { FavoritePropertiesResponse } from "../../types/types"

async function  getAllFavoritesApi() {
 const response=await apiClient.get<FavoritePropertiesResponse>("/api/Favorites")
 return response
}

export default getAllFavoritesApi
