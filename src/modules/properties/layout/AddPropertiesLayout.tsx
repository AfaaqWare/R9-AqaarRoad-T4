import { Fragment } from "react";
import { addPropertiesData } from "../utils/layoutData";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";
import { useTranslations } from "next-intl";
import { AddPropertiesLayoutProps } from "../types/layoutType";
import { List } from "@/shared/components/atoms/List";

function AddPropertiesLayout({ currentStep = 1, children }: AddPropertiesLayoutProps) {
  const t = useTranslations("auth.properties.steps");
  return (
    <section className="w-full mx-auto max-w-3xl px-3 md:px-0 mt-10 ">
      <List
        items={addPropertiesData}
        getKey={(step) => step.id}
        className="relative flex items-start justify-between"
        renderItem={(step) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <Fragment key={step.id}>
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div
                  className={
                    isActive
                      ? "flex h-8 w-8 items-center justify-center rounded-md ds-border-privacy border ds-bg-blue-normal md:p-6 p-3 "
                      : isCompleted
                      ? "flex h-8 w-8 items-center justify-center rounded-md ds-bg-blue-normal border ds-border-privacy md:p-6 p-3 "
                      : "flex h-8 w-8 items-center justify-center rounded-md border ds-border-secondary md:p-6 p-3 "
                  }
                >
                <Text className={isActive ? " !ds-text-property-active" :isCompleted ? "!ds-text-green-neon" : ""}>
                    {isCompleted ? "✓" : step.id} 
                </Text>
                </div>
                      <Title as="h2"
                      className={isCompleted ? "md:text-[20px] text-sm" : isActive  ?
                      "md:text-[20px] text-sm" : "md:text-[20px] text-sm !ds-text-description"}>
                      {t(step.key)} </Title>
              </div>
              {step.id < addPropertiesData.length && (
                <div
                  aria-hidden="true"
                  className="mx-2 mt-5 h-[2px] min-w-[24px] flex-1 ds-bg-blue-normal sm:mx-4 md:mt-7"
                />
              )}
            </Fragment>
          );
        }}
      />
      <div className="w-full">{children}</div>
    </section>
  );
}

export default AddPropertiesLayout;