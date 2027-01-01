"use client";

import { useTranslations } from "next-intl";
import { Info } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Text } from "@/shared/components/atoms/Text";
import { PROPERTY_DETAILS_TABS } from "../../data/propertyDetails.constants";
import type { PropertyDetailsTabsProps, TabEmptyBoxProps } from "../../types/propertyDetails.types";

function TabEmptyBox({ message }: TabEmptyBoxProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-8 text-center">
      <Info className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
      <Text className="text-sm text-muted-foreground">{message}</Text>
    </div>
  );
}

export function PropertyDetailsTabs({ description }: PropertyDetailsTabsProps) {
  const t = useTranslations("propertyDetails");

  return (
    <Tabs defaultValue="about" className="w-full space-y-5">
      <div className="border-b border-border pb-2">
        <TabsList className="mx-auto flex h-auto w-full flex-nowrap justify-start gap-2 overflow-x-auto bg-transparent p-0 sm:w-fit sm:justify-center">
          {PROPERTY_DETAILS_TABS.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="shrink-0 rounded-md px-5 py-2 text-sm font-medium text-foreground transition-colors data-active:bg-secondary data-active:text-secondary-foreground"
            >
              {t(tab.labelKey)}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value="about" className="mt-0">
        {description ? (
          <div className="rounded-xl border border-border bg-card p-6 text-sm leading-relaxed text-foreground sm:text-base">
            <Text className="whitespace-pre-line">{description}</Text>
          </div>
        ) : (
          <TabEmptyBox message={t("empty.about")} />
        )}
      </TabsContent>

      <TabsContent value="unitTypes" className="mt-0">
        <TabEmptyBox message={t("empty.unitTypes")} />
      </TabsContent>

      <TabsContent value="paymentPlans" className="mt-0">
        <TabEmptyBox message={t("empty.paymentPlans")} />
      </TabsContent>

      <TabsContent value="features" className="mt-0">
        <TabEmptyBox message={t("empty.features")} />
      </TabsContent>
    </Tabs>
  );
}
