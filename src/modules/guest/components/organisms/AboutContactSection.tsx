"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/components/ui/button";

export function AboutContactSection() {
  const t = useTranslations("guest.about.contactSection");

  return (
    <section className="ds-bg-form w-full py-10 md:py-16">
      <div className="container mx-auto px-4">
        <div className="ds-bg-form ds-border-secondary flex flex-col items-center justify-center rounded-3xl border px-6 py-12 text-center md:px-12 md:py-16">
          <h2 className="font-heading ds-text-primary text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
            {t("title")}
          </h2>

          <p className="ds-text-secondary mt-3 max-w-xl text-sm md:text-base">
            {t("description")}
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                variant="ghost"
                size="lg"
                className="ds-bg-card ds-text-primary ds-transition-fast hover:bg-accent hover:ds-border-muted h-11 w-full rounded-xl border border-transparent px-7 text-sm font-bold sm:w-auto"
              >
                {t("contactUs")}
              </Button>
            </Link>

            <Link href="/add-property" className="w-full sm:w-auto">
              <Button
                variant="secondary"
                size="lg"
                className="ds-transition-fast h-11 w-full rounded-xl px-7 text-sm font-semibold sm:w-auto"
              >
                {t("addProperty")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}