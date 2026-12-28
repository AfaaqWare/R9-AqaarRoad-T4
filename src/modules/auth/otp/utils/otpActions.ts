import { confirmEmail, resendConfirmation } from "@/modules/auth/api/otp";
import { forgetPasswordApi } from "@/modules/auth/forget-password/api/ForgetPassword";
import type { OtpFormValues } from "@/modules/auth/otp/types/otp-types";
import { setResetToken } from "@/modules/auth/otp/utils/resetToken";

const RESET_EMAIL_COOKIE = "resetEmail";

export class MissingResetEmailError extends Error {
  constructor() {
    super("Reset email cookie is missing");
    this.name = "MissingResetEmailError";
  }
}

function getCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const prefix = `${encodeURIComponent(name)}=`;
  const cookie = document.cookie.split("; ").find(item => item.startsWith(prefix));
  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : "";
}

export function getResetEmailCookie(): string {
  return getCookie(RESET_EMAIL_COOKIE);
}

export async function verifyOtp({
  code,
  isPasswordReset,
  email,
}: {
  code: OtpFormValues["code"];
  isPasswordReset: boolean;
  email: string;
}): Promise<void> {
  const token = code.join("");

  if (isPasswordReset) {
    setResetToken(token);
    return;
  }

  await confirmEmail({ email, token });
}

export async function resendOtp({
  isPasswordReset,
  email,
}: {
  isPasswordReset: boolean;
  email: string;
}): Promise<void> {
  if (isPasswordReset) {
    const resetEmail = getResetEmailCookie() || email;

    if (!resetEmail) {
      throw new MissingResetEmailError();
    }

    await forgetPasswordApi({ email: resetEmail });
    return;
  }

  await resendConfirmation({ email });
}
