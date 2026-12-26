"use client";
import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { addPropertiesData } from "@/modules/properties/utils/layoutData";
import { List } from "@/shared/components/atoms/List";
import { Text } from "@/shared/components/atoms/Text";

function PropertiesSteps() {
  const t = useTranslations("properties.layout.steps");
  const segment = useSelectedLayoutSegment();
  const currentStep =
    addPropertiesData.find((item) => item.segment === segment)?.id ?? 1;

  return (
    <section className="mx-auto mt-10 w-full max-w-3xl md:px-2 px-5">
      <List
        as="ol"
        items={addPropertiesData}
        getKey={(step) => step.id}
        className="relative flex items-start justify-between"
        renderItem={(step) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;
          const isLast = step.id === addPropertiesData.length;

          return (
            <li
              aria-current={isActive ? "step" : undefined}
              className={cn("flex items-start", !isLast && "flex-auto")}
            >
              <div className="relative z-10 flex flex-col items-center gap-2">
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-md border md:size-12",
                    isActive || isCompleted
                      ? "ds-bg-blue-normal ds-border-privacy"
                      : "ds-border-secondary",
                  )}
                >
                  <Text
                    as="span"
                    className={cn(
                      isActive && "!ds-text-property-active",
                      isCompleted && "!ds-text-green-neon",
                    )}
                  >
                    {isCompleted ? <span aria-hidden="true">✓</span> : step.id}
                  </Text>
                </span>

                <Text
                  as="span"
                  tone="title"
                  weight={isActive || isCompleted ? "bold" : undefined}
                  size="xl"
                  className={cn( !isActive && !isCompleted && "!ds-text-description")}
                >
                  {t(step.key)}
                  {isCompleted && <span className="sr-only"> ({t("completed")})</span>}
                </Text>
              </div>

              {!isLast && (
                <span
                  aria-hidden="true"
                  className="mx-2 mt-5 h-[2px] min-w-[24px] flex-1 ds-bg-blue-normal sm:mx-4 md:mt-7"
                />
              )}
            </li>
          );
        }}
      />
    </section>
  );
}

export default PropertiesSteps;