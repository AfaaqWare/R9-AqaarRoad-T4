import type {
  ApiResult,
  ConfirmEmailRequest,
  ResendConfirmationRequest,
} from "../types/otp.types";



async function post(path: string, body: unknown): Promise<ApiResult> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) return { ok: true };
    return { ok: false, status: res.status, message: res.statusText || "" };
  } catch {
    return { ok: false, status: 0, message: "" };
  }
}

export const confirmEmail = (data: ConfirmEmailRequest) => post("/api/Auth/confirm-email", data);

export const resendConfirmation = (data: ResendConfirmationRequest) =>
  post("/api/Auth/resend-confirmation", data);