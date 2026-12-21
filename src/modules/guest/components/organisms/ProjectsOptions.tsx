
"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/components/ui/button";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";

import {
  projectOption1,
  projectOption2,
  projectOption3,
  projectOption4,
} from "@/shared/utils/data";

export default function ProjectsOptions() {
  const t = useTranslations("projects.options");

  return (
    <div className="mx-auto mt-4  grid w-[90%] grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:w-[80%] lg:grid-cols-4">
      <Field className="min-w-0">
        <FieldLabel className="text-secondary font-semibold text-base leading-12">
          {t("cityArea")}
        </FieldLabel>

        <Select items={projectOption1}>
          <SelectTrigger className="w-full border text-base text-primary-dark-hover border-primary rounded-[8px]">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              {projectOption1.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {t(`selectOptions.${item.label}`)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Field className="min-w-0">
        <FieldLabel className="text-secondary font-semibold text-base leading-12">
          {t("projectStatus")}
        </FieldLabel>

        <Select items={projectOption2}>
          <SelectTrigger className="w-full border text-base text-primary-dark-hover border-primary rounded-[8px]">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              {projectOption2.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {t(`selectOptions.${item.label}`)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Field className="min-w-0">
        <FieldLabel className="text-secondary font-semibold text-base leading-12">
          {t("developer")}
        </FieldLabel>

        <Select items={projectOption3}>
          <SelectTrigger className="w-full border text-base text-primary-dark-hover border-primary rounded-[8px]">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              {projectOption3.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {t(`selectOptions.${item.label}`)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Field className="min-w-0">
        <FieldLabel className="text-secondary font-semibold text-base leading-12">
          {t("priceRange")}
        </FieldLabel>

        <Select items={projectOption4}>
          <SelectTrigger className="w-full border p-sm text-base text-primary-dark-hover border-primary rounded-[8px]">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              {projectOption4.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {t(`selectOptions.${item.label}`)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Button className="bg-primary w-full  text-background font-semibold text-base rounded-md py-sm px-5xl leading-title-48 sm:col-span-2 lg:col-span-4 ">
        {t("searchButton")}
      </Button>
    </div>
  );
}
