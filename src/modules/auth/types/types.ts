import { ReactNode } from "react";

export type AuthMode = "login" | "register";

export type AuthGuardMode = "protected" | "guest";

export type GuardStatus = "checking" | "authorized" | "redirecting";

export interface AuthGuardProps {
  children: ReactNode;
  mode: AuthGuardMode;
  loginPath?: string;
  homePath?: string;
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface LoginResponseDto {
  token: string;
  expiresInMinutes?: number | string;
  refreshToken?: string;
  refreshTokenExpiresInDays?: number | string;
}

export interface RegisterRequestDto {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  role: string;
}

export interface RegisterResponseDto {
  userId: string;
  email: string;
  message: string;
}

export interface ForgotPasswordRequestDto {
  email: string;
}

export interface ResetPasswordRequestDto {
  email: string;
  token: string;
  newPassword: string;
}

export interface RefreshTokenRequestDto {
  refreshToken: string;
}

export interface LogoutRequestDto {
  refreshToken?: string;
}

export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  message?: string;
}

export interface ValidationProblemDetails extends ProblemDetails {
  errors?: Record<string, string[] | string>;
}

export interface ParsedAuthError {
  message: string;
  fieldErrors: Record<string, string>;
  status?: number;
}
