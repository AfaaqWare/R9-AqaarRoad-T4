"use client";

import { Languages, Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { setLocale } from "@/i18n/actions";
import { cn } from "@/lib/utils";

export default function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("locale-switcher");
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();

  const nextLocale = locale === "ar" ? "en" : "ar";
  const nextLocaleLabel = t(nextLocale);

  const handleSwitch = () => {
    startTransition(async () => {
      await setLocale(nextLocale);
    });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      disabled={isPending}
      aria-label={t("switchTo", { language: nextLocaleLabel })}
      title={t("switchTo", { language: nextLocaleLabel })}
      className={cn(
        "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3 text-sm font-medium text-foreground shadow-sm transition-colors select-none",
        "hover:border-primary hover:bg-accent hover:text-accent-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
        "disabled:cursor-wait disabled:opacity-70",
        className,
      )}
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Languages className="size-4" aria-hidden="true" />
      )}
      <span lang={nextLocale}>{nextLocaleLabel}</span>
    </button>
  );
}
