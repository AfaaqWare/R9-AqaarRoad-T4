"use client";

import { useEffect, useMemo } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslations } from "next-intl";
import { useForm, useWatch } from "react-hook-form";
import {
  ADD_PROPERTY_DRAFT_KEY,
  PROPERTY_TYPES,
  findPropertyCategoryById,
} from "@/modules/properties/add-property/utils/data";
import { createAddPropertyStep1Schema } from "@/modules/properties/schema/propertySchema";
import type {
  AddPropertyStep1FormValues,
  AddPropertyStep1Payload,
  ListingPurpose,
  PropertyCategory,
  UseAddPropertyStep1Options,
} from "@/modules/properties/types/types";

const step1Schema = createAddPropertyStep1Schema();

/** Manages Add Property Step 1 state, validation, live i18n errors, and sessionStorage draft sync. */
export function useAddPropertyStep1({ onNext }: UseAddPropertyStep1Options = {}) {
  const t = useTranslations("properties.addProperty.step1");

  const form = useForm<AddPropertyStep1FormValues>({
    resolver: yupResolver(step1Schema),
    defaultValues: {
      purpose: "",
      category: "",
      propertyTypeId: "",
    },
    mode: "onTouched",
  });

  const { errors } = form.formState;

  const selectedPurpose = useWatch({ control: form.control, name: "purpose" });
  const selectedCategory = useWatch({ control: form.control, name: "category" });
  const selectedPropertyTypeId = useWatch({
    control: form.control,
    name: "propertyTypeId",
  });

  // Restore saved purpose and propertyTypeId from sessionStorage if the user navigates back.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(ADD_PROPERTY_DRAFT_KEY);
      if (!raw) return;

      const draft = JSON.parse(raw) as Partial<AddPropertyStep1Payload>;
      const restoredPurpose: ListingPurpose | "" =
        draft.purpose === "Sale" || draft.purpose === "Rent" ? draft.purpose : "";
      const restoredTypeId =
        typeof draft.propertyTypeId === "string" ? draft.propertyTypeId : "";
      const derivedCategory = restoredTypeId
        ? findPropertyCategoryById(restoredTypeId)
        : "";

      if (restoredPurpose || derivedCategory) {
        form.reset({
          purpose: restoredPurpose,
          category: derivedCategory,
          propertyTypeId: derivedCategory ? restoredTypeId : "",
        });
      }
    } catch {
      // Ignore malformed sessionStorage draft values.
    }
  }, [form]);

  const filteredPropertyTypes = useMemo(() => {
    if (!selectedCategory) return [];
    return PROPERTY_TYPES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  function selectPurpose(purpose: ListingPurpose) {
    form.setValue("purpose", purpose, {
      shouldValidate: true,
      shouldTouch: true,
    });
  }

  function selectCategory(category: PropertyCategory) {
    const currentTypeId = form.getValues("propertyTypeId");
    form.setValue("category", category, {
      shouldValidate: true,
      shouldTouch: true,
    });

    if (
      currentTypeId &&
      findPropertyCategoryById(currentTypeId) !== category
    ) {
      form.setValue("propertyTypeId", "", {
        shouldValidate: false,
        shouldTouch: false,
      });
    }
  }

  function selectPropertyType(propertyTypeId: string) {
    form.setValue("propertyTypeId", propertyTypeId, {
      shouldValidate: true,
      shouldTouch: true,
    });
  }

  function getFieldError(
    field: keyof AddPropertyStep1FormValues,
  ): string | undefined {
    const fieldError = errors[field];
    if (!fieldError?.message) return undefined;

    const translationKey = `validation.${fieldError.message}`;
    return t.has(translationKey) ? t(translationKey) : fieldError.message;
  }

  const onSubmit = form.handleSubmit((values) => {
    const payload: AddPropertyStep1Payload = {
      purpose: values.purpose as ListingPurpose,
      propertyTypeId: values.propertyTypeId,
    };

    try {
      const existing = JSON.parse(
        sessionStorage.getItem(ADD_PROPERTY_DRAFT_KEY) ?? "{}",
      ) as Record<string, unknown>;
      sessionStorage.setItem(
        ADD_PROPERTY_DRAFT_KEY,
        JSON.stringify({ ...existing, ...payload }),
      );
    } catch {
      // Proceed to next step even if sessionStorage is unavailable.
    }

    onNext?.(payload);
  });

  return {
    form,
    selectedPurpose,
    selectedCategory,
    selectedPropertyTypeId,
    filteredPropertyTypes,
    selectPurpose,
    selectCategory,
    selectPropertyType,
    getFieldError,
    onSubmit,
  };
}
