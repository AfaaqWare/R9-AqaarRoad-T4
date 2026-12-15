"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/components/ui/button";
import { PRIVACY_ACCORDION_ITEMS } from "@/modules/guest/privacy/utils/data";

export function PrivacyBottomSection() {
  const t = useTranslations("privacy.bottomSection");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleDataRequest = (type: "copy" | "delete") => {
    setStatusMessage(
      type === "copy" ? t("rights.copyRequested") : t("rights.deleteRequested")
    );
  };

  return (
    <section className="ds-bg-primary-300 w-full py-10 md:py-14">
      <div className="container mx-auto max-w-5xl px-4">

        <div className="flex flex-col gap-3.5">
          {PRIVACY_ACCORDION_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);

            return (
              <div
                key={item.id}
                className="ds-bg-card ds-border-muted ds-transition-fast overflow-hidden rounded-2xl border shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="hover:bg-accent/25 ds-transition-fast flex w-full items-center justify-between gap-4 px-5 py-4 text-start md:px-7 md:py-4.5"
                >
                  <span className="ds-text-primary flex items-center gap-3 text-base font-bold md:text-md">
                    <span aria-hidden="true" className="text-xl md:text-2xl">
                      {item.icon}
                    </span>
                    <span>{t(item.titleKey)}</span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`ds-text-secondary ds-transition-fast shrink-0 select-none text-xl font-normal md:text-2xl ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="ds-border-muted border-t px-5 py-4 text-start md:px-7">
                    <p className="ds-text-secondary text-sm leading-relaxed md:text-base">
                      {t(item.bodyKey)}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>


        <div className="ds-bg ds-border-muted mt-8 rounded-2xl border px-6 py-7 md:px-10 md:py-8">
          <div className="flex flex-col items-stretch justify-between gap-6 md:flex-row md:items-center">

            <div className="text-start md:max-w-lg">
              <h2 className="font-heading ds-text-secondary-brand text-base font-bold md:text-lg">
                {t("rights.title")}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-(--color-text-gold) md:text-sm">
                {t("rights.description")}
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-64">
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={() => handleDataRequest("copy")}
                className="ds-transition-fast h-11 w-full rounded-xl px-5 text-xs font-semibold md:text-sm"
              >
                {t("rights.requestCopy")}
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="lg"
                onClick={() => handleDataRequest("delete")}
                className="bg-(--color-surface-light) text-secondary hover:bg-(--blue-light-active) hover:text-secondary ds-transition-fast h-11 w-full rounded-xl px-5 text-xs font-semibold md:text-sm"
              >
                {t("rights.deleteData")}
              </Button>
            </div>
          </div>

          {statusMessage && (
            <p
              role="status"
              className="ds-text-primary mt-4 text-start text-xs font-medium"
            >
              {statusMessage}
            </p>
          )}
        </div>

        <div className="mt-6 text-center">
          <p className="ds-text-secondary text-xs md:text-sm">
            <span>{t("contact.label")} : </span>
            <a
              href={`mailto:${t("contact.email")}`}
              className="ds-text-secondary font-medium underline-offset-4 hover:underline"
            >
              {t("contact.email")}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}