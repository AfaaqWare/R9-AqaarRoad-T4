import apiClient from "@/services/ApiClient"
import { FavoritesResponse } from "../types/types"

async function  getAllFavoritesApi() {
 const response=await apiClient.get<FavoritesResponse>("/api/Favorites")
 return response
}

export default getAllFavoritesApi
