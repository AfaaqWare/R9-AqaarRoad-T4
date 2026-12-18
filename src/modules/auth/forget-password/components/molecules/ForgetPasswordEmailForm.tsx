"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import InputForm from "@/shared/components/atoms/inputForm";
import { Button } from "@/shared/components/ui/button";
import { Text } from "@/shared/components/atoms/Text";
import { useForgetPassword } from "@/modules/auth/hooks/useForgetPassword";
import {parseApiError} from "@/shared/api/parseApiError";
import type {
  ForgotPasswordEmailFormProps,
  ForgotPasswordFormValues,
} from "@/modules/auth/types/forgetpassword";

export default function ForgotPasswordEmailForm({
  redirectTo = "/auth/forget-password/step-two",
}: ForgotPasswordEmailFormProps) {
  const t = useTranslations("auth.forgotPassword");
  const locale = useLocale();
  const router = useRouter();
  const { mutate, isPending } = useForgetPassword();

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const schema = useMemo(
    () =>
      yup.object({
        email: yup
          .string()
          .trim()
          .required(t("validation.emailRequired"))
          .email(t("validation.emailInvalid")),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    setError,
    formState: { errors, isValid },
  } = useForm<ForgotPasswordFormValues>({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: { email: "" },
  });

  useEffect(() => {
    void trigger();
  }, [locale, trigger]);

  const onSubmit = (data: ForgotPasswordFormValues) => {
  setFeedback(null);

  mutate(
    { email: data.email },
    {
      onSuccess: (res) => {
      
        document.cookie = `resetEmail=${encodeURIComponent(data.email)}; path=/; max-age=900; SameSite=Lax`;

        setFeedback({
          type: "success",
          text: res?.message || t("feedback.defaultSuccess"),
        });
        reset();
        router.push(redirectTo);
      },
      onError: (error) => {
        const { fieldErrors, formMessage } = parseApiError(
          error,
          t("feedback.defaultError"),
          { email: "email" }
        );

        if (fieldErrors.email) {
          setError("email", { type: "server", message: fieldErrors.email });
        }

        if (formMessage) {
          setFeedback({
            type: "error",
            text: formMessage,
          });
        }
      },
    }
  );
};

  return (
    <form
      className="flex flex-col items-center gap-4 mt-10"
      onSubmit={handleSubmit(onSubmit)}
    >
      <InputForm
        type="email"
        placeholder={t("fields.email.placeholder")}
        label={t("fields.email.label")}
        {...register("email")}
      />

      {errors.email && (
        <Text className="text-red-500 text-sm">{errors.email.message}</Text>
      )}

      <Button
        type="submit"
        className="md:w-[520px] md:h-[58px] w-[340px] h-[50px] text-white rounded-[16px] mt-5 bg-secondary-hover"
        disabled={!isValid || isPending}
      >
        {t("actions.sendCode")}
      </Button>

      {feedback && (
        <Text
          className={
            feedback.type === "error"
              ? "text-red-500 text-sm"
              : "text-green-600 text-sm"
          }
        >
          {feedback.text}
        </Text>
      )}
    </form>
  );
}