import type {
  CreatePropertyInquiryRequest,
  CreatePropertyInquiryResponse,
} from "@/modules/appointments/types/types";
import apiClient from "@/services/ApiClient";

/** Submits a new property inquiry to POST /api/PropertyInquiries. */
export async function createPropertyInquiryApi(
  payload: CreatePropertyInquiryRequest,
): Promise<CreatePropertyInquiryResponse> {
  return apiClient.post<CreatePropertyInquiryResponse>("/api/PropertyInquiries", payload);
}
