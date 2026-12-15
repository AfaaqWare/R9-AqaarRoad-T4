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
