"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/components/ui/button";
import { OtpField } from "@/modules/auth/otp/components/atoms/OtpInput";
import { OtpHeader } from "@/modules/auth/otp/components/molecules/OtpHeader";
import { ResendCode } from "@/modules/auth/otp/components/molecules/ResendCode";
import { useCountdown } from "@/modules/auth/otp/hooks/use-countdown";
import type { OtpFormValues } from "@/modules/auth/otp/types/otp-types";
import {
  MissingResetEmailError,
  resendOtp,
  verifyOtp,
} from "@/modules/auth/otp/utils/otpActions";

const LENGTH = 5;
const TOTAL_STEPS = 3;

export function VerifyOtpForm() {
  const t = useTranslations("auth.otp");
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const isPasswordReset = searchParams.get("purpose") === "reset";
  const [step, setStep] = useState(2);
  const { seconds, restart, stop } = useCountdown(59);
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<OtpFormValues>({
    defaultValues: { code: Array(LENGTH).fill("") },
    mode: "onChange",
  });

  async function onSubmit({ code }: OtpFormValues) {
    try {
      await verifyOtp({ code, isPasswordReset, email });
      setStep(3);

      if (isPasswordReset) {
        router.push("/reset-password");
      }
    } catch {
      stop();
      reset();
      setError("root.server", { message: t("errors.verify") });
    }
  }

  async function onResend() {
    try {
      await resendOtp({ isPasswordReset, email });
      restart();
    } catch (error) {
      const message =
        error instanceof MissingResetEmailError
          ? t("errors.missingEmail")
          : t("errors.resend");
      setError("root.server", { message });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="ds-bg-card ds-shadow-lg w-full max-w-2xl space-y-6 rounded-3xl p-6 text-center sm:p-12"
    >
      <OtpHeader step={step} total={TOTAL_STEPS} length={LENGTH} />

      <OtpField register={register} length={LENGTH} />

      {errors.root?.server && (
        <p role="alert" className="ds-text-error text-sm">
          {errors.root.server.message}
        </p>
      )}

      <ResendCode seconds={seconds} onResend={onResend} />

      <Button
        type="submit"
        className="ds-bg-button-auth h-13 w-full rounded-2xl text-white"
        disabled={isSubmitting || !isValid}
      >
        {isSubmitting ? t("verifying") : t("submit")}
      </Button>

      <Link
        href={isPasswordReset ? "/forget-password" : "/signup"}
        className="ds-text-secondary-brand inline-block text-sm"
      >
        {t("changeContact")}
      </Link>
    </form>
  );
}
