"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { TextField } from "@/modules/properties/add-property/components/atoms/text-field";
import { SelectField } from "@/modules/properties/add-property/components/atoms/select-field";
import { TextareaField } from "@/modules/properties/add-property/components/atoms/textarea-field";
import { ChipGroup } from "@/modules/properties/add-property/components/molecules/chip-group";
import { PropertyStepper } from "@/modules/properties/add-property/components/molecules/property-stepper";
import { loadDraft, saveDraft } from "@/modules/properties/utils/property-draft";
import {
  CITIES,
  DETAILS_DEFAULTS,
  FEATURES,
  FINISHING,
} from "@/modules/properties/utils/property.constants";
import type { PropertyDetailsValues } from "@/modules/properties/types/addProperty.types";

export function PropertyDetailsForm() {
const t = useTranslations("addProperty.details");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { isValid },
  } = useForm<PropertyDetailsValues>({
    defaultValues: DETAILS_DEFAULTS,
    mode: "onChange",
  });

  useEffect(() => {
    reset({ ...DETAILS_DEFAULTS, ...loadDraft() });
  }, [reset]);

  function onSubmit(values: PropertyDetailsValues) {
    saveDraft(values);
    router.push("/add-property/media");
  }

  return (
    <form
      onChange={() => saveDraft(getValues())} 
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto w-full max-w-3xl space-y-8"
    >
      <PropertyStepper current={2} />

      <TextField
        label={t("title")}
        placeholder={t("titlePlaceholder")}
        {...register("title", { required: true })}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <SelectField
          label={t("city")}
          placeholder={t("cityPlaceholder")}
          {...register("city", { required: true })}
        >
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {t(`cities.${city}`)}
            </option>
          ))}
        </SelectField>

        <TextField
          label={t("district")}
          placeholder={t("districtPlaceholder")}
          {...register("district", { required: true })}
        />
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <TextField
          type="number"
          label={t("area")}
          {...register("area", { required: true, min: 1 })}
        />
        <TextField
          type="number"
          label={t("bedrooms")}
          {...register("bedrooms", { required: true, min: 0 })}
        />
        <TextField
          type="number"
          label={t("bathrooms")}
          {...register("bathrooms", { required: true, min: 0 })}
        />
        <TextField
          type="number"
          label={t("floor")}
          {...register("floor", { required: true, min: 0 })}
        />
      </div>

      <ChipGroup
        title={t("finishing.title")}
        type="radio"
        options={FINISHING.map((value) => ({ value, label: t(`finishing.${value}`) }))}
        registration={register("finishing", { required: true })}
      />

      <ChipGroup
        title={t("features.title")}
        type="checkbox"
        options={FEATURES.map((value) => ({ value, label: t(`features.${value}`) }))}
        registration={register("features")}
      />

      <TextareaField
        label={t("description")}
        placeholder={t("descriptionPlaceholder")}
        {...register("description", { required: true })}
      />

      <div className="flex items-center justify-between">
        <Link
          href="/add-property/type"
          className="inline-flex h-12 items-center gap-2 rounded-xl border ds-border-primary px-8 font-bold ds-text-primary"
        >
          {t("previous")}
          <ArrowRight className="size-4 ltr:rotate-180" />
        </Link>

        <Button
          type="submit"
          disabled={!isValid}
          className="h-12 cursor-pointer gap-2 rounded-xl px-8 font-bold text-white ds-bg-button-auth! hover:ds-bg-button-auth!"
        >
          {t("next")}
          <ArrowLeft className="size-4 ltr:rotate-180" />
        </Button>
      </div>
    </form>
  );
}