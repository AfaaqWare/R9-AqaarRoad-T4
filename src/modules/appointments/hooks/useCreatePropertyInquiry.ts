"use client";

import { createPropertyInquiryApi } from "@/modules/appointments/api/createPropertyInquiryApi";
import type {
  CreatePropertyInquiryRequest,
  CreatePropertyInquiryResponse,
} from "@/modules/appointments/types/types";
import { useApiMutation } from "@/shared/hooks/useApiMutation";

export function useCreatePropertyInquiry() {
  return useApiMutation<CreatePropertyInquiryRequest, CreatePropertyInquiryResponse>({
    mutationFn: createPropertyInquiryApi,
  });
}
