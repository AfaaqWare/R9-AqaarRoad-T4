"use client";

import { useTranslations } from "next-intl";

export function XLoginButton() {
  const t = useTranslations("auth.login");

  return (
    <button
      type="button"
      onClick={() => {
        window.location.href = "/api/auth/x/login";
      }}
      className="bg-secondary text-secondary-foreground border-border hover:bg-secondary-hover focus-visible:ring-ring flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border px-4 py-3 text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.6L5.4 22H2.2l7.3-8.4L1.7 2h6.5l4.4 6.9L18.9 2Zm-1.1 18h1.7L7.2 3.9H5.4L17.8 20Z" />
      </svg>

      <span>{t("xButton")}</span>
    </button>
  );
}
