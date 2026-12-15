"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import {
  useForgetPasswordMutation,
  useResetPasswordMutation,
} from "../../hooks/useAuthMutations";
import { PasswordInput } from "../atoms/PasswordInput";
import { AuthFieldError } from "../atoms/AuthFieldError";

interface ForgotPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultEmail?: string;
}

export function ForgotPasswordDialog({
  open,
  onOpenChange,
  defaultEmail = "",
}: ForgotPasswordDialogProps) {
  const t = useTranslations("auth");
  const [step, setStep] = useState<"request" | "reset">("request");
  const [email, setEmail] = useState(defaultEmail);
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const forgetMutation = useForgetPasswordMutation();
  const resetMutation = useResetPasswordMutation();

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    if (!email.trim()) {
      setLocalError(t("validation.emailRequired"));
      return;
    }
    try {
      await forgetMutation.mutateAsync({ email: email.trim() });
      setStep("reset");
    } catch {
      // Handled by mutation onError toast
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    if (!token.trim()) {
      setLocalError(t("validation.tokenRequired"));
      return;
    }
    if (newPassword.length < 8) {
      setLocalError(t("validation.passwordMinRegister"));
      return;
    }
    try {
      await resetMutation.mutateAsync({
        email: email.trim(),
        token: token.trim(),
        newPassword,
      });
      setStep("request");
      setToken("");
      setNewPassword("");
      onOpenChange(false);
    } catch {
      // Handled by mutation onError toast
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="ds-bg-primary-300 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading ds-text-secondary-brand text-start text-lg font-extrabold">
            {step === "request"
              ? t("forgotPassword.title")
              : t("forgotPassword.resetTitle")}
          </DialogTitle>
          <DialogDescription className="ds-text-secondary text-start text-xs sm:text-sm">
            {step === "request"
              ? t("forgotPassword.subtitle")
              : t("forgotPassword.resetSubtitle")}
          </DialogDescription>
        </DialogHeader>

        {step === "request" ? (
          <form onSubmit={handleRequestSubmit} className="mt-2 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="forgot-email"
                className="ds-text-primary text-start text-sm font-medium"
              >
                {t("forgotPassword.emailLabel")}
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("forgotPassword.emailPlaceholder")}
                className="ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none"
              />
              <AuthFieldError message={localError} />
            </div>

            <Button
              type="submit"
              disabled={forgetMutation.isPending}
              className="ds-bg-secondary text-secondary-foreground h-11 w-full rounded-lg text-sm font-extrabold"
            >
              {forgetMutation.isPending
                ? t("forgotPassword.submitting")
                : t("forgotPassword.submit")}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleResetSubmit} className="mt-2 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="reset-token"
                className="ds-text-primary text-start text-sm font-medium"
              >
                {t("forgotPassword.tokenLabel")}
              </label>
              <input
                id="reset-token"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder={t("forgotPassword.tokenPlaceholder")}
                className="ds-bg-form ds-border-alt focus:ds-border-focus h-12 w-full rounded-lg border px-3.5 text-sm focus:outline-none"
              />
            </div>

            <PasswordInput
              label={t("forgotPassword.newPasswordLabel")}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              showLabel={t("login.showPassword")}
              hideLabel={t("login.hidePassword")}
            />

            <AuthFieldError message={localError} />

            <div className="flex flex-col gap-2">
              <Button
                type="submit"
                disabled={resetMutation.isPending}
                className="ds-bg-secondary text-secondary-foreground h-11 w-full rounded-lg text-sm font-extrabold"
              >
                {resetMutation.isPending
                  ? t("forgotPassword.resetSubmitting")
                  : t("forgotPassword.resetSubmit")}
              </Button>
              <button
                type="button"
                onClick={() => setStep("request")}
                className="ds-text-secondary hover:ds-text-primary text-center text-xs font-medium underline-offset-4 hover:underline"
              >
                {t("forgotPassword.backToLogin")}
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
