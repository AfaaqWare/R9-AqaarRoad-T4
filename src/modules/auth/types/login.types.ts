/** Request payload matching POST /api/Auth/login (`LoginRequestDto`). */
export interface LoginRequestDto {
  email: string;
  password: string;
}

/** Success payload returned by POST /api/Auth/login (`LoginResponseDto`). */
export interface LoginResponseDto {
  token: string;
  expiresInMinutes?: number;
  refreshToken?: string;
  refreshTokenExpiresInDays?: number | string;
}

/** Client-side login form values. */
export type LoginFormValues = LoginRequestDto;

export type LoginValidationKey =
  | "emailRequired"
  | "emailInvalid"
  | "passwordRequired"
  | "passwordMinLogin";

export type LoginValidationTranslator = (key: LoginValidationKey) => string;
