"use client";

import { useEffect, useMemo, useRef } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm, useWatch } from "react-hook-form";
import {
  ADD_PROPERTY_DRAFT_KEY,
  findPropertyCategoryById,
  mapPropertyTypeDto,
} from "@/modules/properties/add-property/utils/data";
import { createAddPropertyStep1Schema } from "@/modules/properties/schema/propertySchema";
import type {
  AddPropertyStep1FormValues,
  AddPropertyStep1Payload,
  PropertyCategory,
  UseAddPropertyStep1Options,
} from "@/modules/properties/types/types";
import { useActivePropertyTypes } from "@/shared/hooks/useActivePropertyTypes";
import type { ListingPurpose } from "@/shared/types/types";

const step1Schema = createAddPropertyStep1Schema();
const STEP_TWO_ROUTE = "/add-property/step-two";

/** Manages Add Property Step 1 state, API types, validation, draft sync, and navigation. */
export function useAddPropertyStep1({ onNext }: UseAddPropertyStep1Options = {}) {
  const t = useTranslations("properties.addProperty.step1");
  const router = useRouter();
  const hasRestoredDraftRef = useRef(false);

  const {
    data: activeTypesData,
    isLoading: isLoadingTypes,
    isError: isTypesError,
  } = useActivePropertyTypes();

  const propertyTypes = useMemo(
    () => (activeTypesData ?? []).map(mapPropertyTypeDto),
    [activeTypesData],
  );

  const form = useForm<AddPropertyStep1FormValues>({
    resolver: yupResolver(step1Schema),
    defaultValues: {
      purpose: "",
      category: "properties",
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

  // Restore saved purpose and propertyTypeId once active types finish loading.
  useEffect(() => {
    if (isLoadingTypes || hasRestoredDraftRef.current) return;
    hasRestoredDraftRef.current = true;

    try {
      const raw = sessionStorage.getItem(ADD_PROPERTY_DRAFT_KEY);
      if (!raw) return;

      const draft = JSON.parse(raw) as Partial<AddPropertyStep1Payload>;
      const restoredPurpose: ListingPurpose | "" =
        draft.purpose === "Sale" || draft.purpose === "Rent" ? draft.purpose : "";
      const restoredTypeId =
        typeof draft.propertyTypeId === "string" ? draft.propertyTypeId : "";
      const derivedCategory = restoredTypeId
        ? findPropertyCategoryById(propertyTypes, restoredTypeId)
        : "";

      if (restoredPurpose || derivedCategory) {
        form.reset({
          purpose: restoredPurpose,
          category: derivedCategory || "properties",
          propertyTypeId: derivedCategory ? restoredTypeId : "",
        });
      }
    } catch {
      // Ignore malformed sessionStorage draft values.
    }
  }, [form, isLoadingTypes, propertyTypes]);

  const filteredPropertyTypes = useMemo(() => {
    if (!selectedCategory) return [];
    return propertyTypes.filter((item) => item.category === selectedCategory);
  }, [propertyTypes, selectedCategory]);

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
      findPropertyCategoryById(propertyTypes, currentTypeId) !== category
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
    router.push(STEP_TWO_ROUTE);
  });

  return {
    form,
    selectedPurpose,
    selectedCategory,
    selectedPropertyTypeId,
    filteredPropertyTypes,
    isLoadingTypes,
    isTypesError,
    selectPurpose,
    selectCategory,
    selectPropertyType,
    getFieldError,
    onSubmit,
  };
}
