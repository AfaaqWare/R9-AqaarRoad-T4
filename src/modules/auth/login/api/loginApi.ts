import type {
  LoginRequestDto,
  LoginResponseDto,
} from "@/modules/auth/login/types/login.types";
import apiClient from "@/services/ApiClient";

const AUTH_ENDPOINTS = {
  login: "/api/Auth/login",
} as const;

type WrappedLoginResponse =
  | LoginResponseDto
  | { data?: LoginResponseDto; result?: LoginResponseDto };

function unwrapLoginResponse(response: WrappedLoginResponse): LoginResponseDto {
  const candidate =
    "data" in response && response.data
      ? response.data
      : "result" in response && response.result
        ? response.result
        : (response as LoginResponseDto);

  if (!candidate?.token || typeof candidate.token !== "string") {
    throw new Error("Authentication response did not include a valid token.");
  }

  return candidate;
}

/** Submits user credentials to the Auth API and returns the unwrapped session payload. */
export async function loginUser(
  payload: LoginRequestDto,
): Promise<LoginResponseDto> {
  const response = await apiClient.post<WrappedLoginResponse>(
    AUTH_ENDPOINTS.login,
    payload,
  );
  return unwrapLoginResponse(response);
}
