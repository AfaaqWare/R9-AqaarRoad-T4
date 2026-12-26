"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowLeftIcon, ArrowRightIcon } from "@/assets/icons/icons";
import { Button, buttonVariants } from "@/shared/components/ui/button";
import type { StepNavigationProps } from "@/modules/properties/types/addProperty.types";

export function StepNavigation({ previousHref, onNext, nextLabel, isNextDisabled }: StepNavigationProps) {
  const t = useTranslations("addProperty.navigation");

  return (
   <nav aria-label={t("label")} className="flex flex-col-reverse gap-(--space-md) sm:flex-row sm:items-center sm:justify-between">
      {previousHref ? (
        <Link href={previousHref} className={buttonVariants({ variant: "step-prev", size: "step" })}>
          <ArrowLeftIcon aria-hidden className="rtl:rotate-180" />
          {t("previous")}
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
       <Button type="button" variant="step-next" size="step" onClick={onNext} disabled={isNextDisabled}>
    {nextLabel ?? t("next")}
    <ArrowRightIcon aria-hidden className="rtl:rotate-180" />
  </Button>
    </nav>
  );
}