import apiClient from "@/services/ApiClient";
import type {
  ApiResult,
  ConfirmEmailRequest,
  ResendConfirmationRequest,
} from "../types/otp-types";

export const confirmEmail = (data: ConfirmEmailRequest) =>
  apiClient.post<ApiResult>("/api/Auth/confirm-email", data);

export const resendConfirmation = (data: ResendConfirmationRequest) =>
  apiClient.post<ApiResult>("/api/Auth/resend-confirmation", data);