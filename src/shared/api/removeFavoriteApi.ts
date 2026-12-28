
import apiClient from "@/services/ApiClient";

export async function removeFavoriteApi(propertyId: string): Promise<void> {
  await apiClient.delete<void>(`/api/Favorites/${propertyId}`);
}
