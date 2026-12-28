import apiClient from "@/services/ApiClient";
import type {
  ConfirmEmailRequest,
  ResendConfirmationRequest,
} from "@/modules/auth/otp/types/otp-types";

export const confirmEmail = (data: ConfirmEmailRequest) =>
  apiClient.post("/api/Auth/confirm-email", data);

export const resendConfirmation = (data: ResendConfirmationRequest) =>
  apiClient.post("/api/Auth/resend-confirmation", data);
