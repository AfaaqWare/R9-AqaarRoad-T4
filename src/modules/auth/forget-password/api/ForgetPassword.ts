import {ForgetPasswordRequest, ForgetPasswordResponse} from "@/modules/auth/types/forgetpassword";
import apiClient from "@/services/ApiClient";
export function forgetPasswordApi(payload: ForgetPasswordRequest) {
  return apiClient.post<ForgetPasswordResponse>(
    "/api/Auth/forget-password",
    payload
  );
}