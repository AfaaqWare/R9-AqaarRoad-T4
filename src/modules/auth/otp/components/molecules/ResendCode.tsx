import { useTranslations } from "next-intl";
import type { ResendCodeProps } from "@/modules/auth/otp/types/otp-types";


export function ResendCode({ seconds, onResend }: ResendCodeProps) {
  const t = useTranslations("auth.otp");

  return (
    <p className="text-sm ds-text-secondary">
      {t("noCode")}{" "}
      {seconds > 0 ? (
        <span className="ds-text-secondary-brand">
          {t("resendIn", { time: `00:${String(seconds).padStart(2, "0")}` })}
        </span>
      ) : (
        <button
          type="button"
          onClick={onResend}
          className="cursor-pointer ds-text-gold-dark  underline"
        >
          {t("resend")}
        </button>
      )}
    </p>
  );
}
