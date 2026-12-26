"use client";

import { useEffect, useMemo, useRef } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { toast } from "sonner";
import { ADD_PROPERTY_ROUTES } from "@/modules/properties/add-property/utils/constants";
import {
  findPropertyCategoryById,
  mapPropertyTypeDto,
} from "@/modules/properties/add-property/utils/data";
import {
  readDraft,
  updateDraft,
} from "@/modules/properties/add-property/utils/draftStorage";
import { createAddPropertyStep1Schema } from "@/modules/properties/schema/propertySchema";
import type {
  AddPropertyStep1FormValues,
  AddPropertyStep1Payload,
  PropertyCategory,
  UseAddPropertyStep1Options,
} from "@/modules/properties/types/types";
import { useActivePropertyTypes } from "@/shared/hooks/useActivePropertyTypes";
import type { ListingPurpose } from "@/shared/types/properties.type";

const step1Schema = createAddPropertyStep1Schema();

/** Manages Add Property Step 1 state, API types, validation, draft sync, and navigation. */
export function useAddPropertyStep1({ onNext }: UseAddPropertyStep1Options = {}) {
  const t = useTranslations("properties.addProperty.step1");
  const router = useRouter();
  const hasRestoredDraftRef = useRef(false);

  const {
    data: activeTypesData,
    isLoading: isLoadingTypes,
    isError: isTypesError,
    refetch: refetchTypes,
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

  // Restore saved purpose and propertyTypeId from draftStorage once active types finish loading.
  useEffect(() => {
    if (isLoadingTypes || hasRestoredDraftRef.current) return;
    hasRestoredDraftRef.current = true;

    const { details } = readDraft();
    const restoredPurpose: ListingPurpose | "" =
      details.purpose === "Sale" || details.purpose === "Rent" ? details.purpose : "";
    const restoredTypeId =
      typeof details.propertyTypeId === "string" ? details.propertyTypeId : "";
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

  function translateValidationKey(message?: string): string | undefined {
    if (!message) return undefined;
    const translationKey = `validation.${message}`;
    return t.has(translationKey) ? t(translationKey) : message;
  }

  function getFieldError(
    field: keyof AddPropertyStep1FormValues,
  ): string | undefined {
    return translateValidationKey(errors[field]?.message);
  }

  const onSubmit = form.handleSubmit(
    (values) => {
      const payload: AddPropertyStep1Payload = {
        purpose: values.purpose as ListingPurpose,
        propertyTypeId: values.propertyTypeId,
      };

      try {
        updateDraft((draft) => ({
          ...draft,
          details: {
            ...draft.details,
            purpose: payload.purpose,
            propertyTypeId: payload.propertyTypeId,
          },
        }));
      } catch {
        // Proceed to next step even if sessionStorage is unavailable.
      }

      onNext?.(payload);
      router.push(ADD_PROPERTY_ROUTES.stepTwo);
    },
    (submitErrors: FieldErrors<AddPropertyStep1FormValues>) => {
      const firstKey =
        submitErrors.purpose?.message ??
        submitErrors.category?.message ??
        submitErrors.propertyTypeId?.message;
      const message = translateValidationKey(firstKey);
      if (message) {
        toast.error(message);
      }
    },
  );

  return {
    form,
    selectedPurpose,
    selectedCategory,
    selectedPropertyTypeId,
    filteredPropertyTypes,
    isLoadingTypes,
    isTypesError,
    refetchTypes,
    selectPurpose,
    selectCategory,
    selectPropertyType,
    getFieldError,
    onSubmit,
  };
}
