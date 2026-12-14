"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import InputForm from "@/shared/components/atoms/inputForm";
import {Button} from "@/shared/components/ui/button";
import { useForgetPassword } from "@/modules/auth/hooks/useForgetPassword";

interface ForgotPasswordEmailFormProps {
  redirectTo?: string;
}

interface ForgotPasswordFormValues {
  email: string;
}

export default function ForgotPasswordEmailForm({
  redirectTo = "/auth/forget-password/step-two",
}: ForgotPasswordEmailFormProps) {
  const t = useTranslations("auth.forgotPassword");
  const router = useRouter();
  const { mutate, isPending } = useForgetPassword();

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const schema = yup.object({
    email: yup
      .string()
      .trim()
      .required(t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ForgotPasswordFormValues>({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: { email: "" },
  });

  const onSubmit = (data: ForgotPasswordFormValues) => {
    setFeedback(null);
    mutate(
      { email: data.email },
      {
        onSuccess: (res) => {
          setFeedback({
            type: "success",
            text: res?.message || t("feedback.defaultSuccess"),
          });
          router.push(redirectTo);
        },
        onError: () => {
          setFeedback({
            type: "error",
            text: t("feedback.defaultError"),
          });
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
        <p className="text-red-500 text-sm">{errors.email.message}</p>
      )}

      <Button
        type="submit"
        className="md:w-[520px] md:h-[58px] w-[340px] h-[50] text-white rounded-[16px] mt-5 bg-secondary-hover"
        disabled={!isValid || isPending}
      >
        {t("actions.sendCode")}
      </Button>

      {feedback && (
        <p
          className={
            feedback.type === "error"
              ? "text-red-500 text-sm"
              : "text-green-600 text-sm"
          }
        >
          {feedback.text}
        </p>
      )}
    </form>
  );
}