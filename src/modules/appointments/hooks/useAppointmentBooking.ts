"use client";

import { useEffect, useRef } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { isAxiosError } from "axios";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { toast } from "sonner";
import { useCreatePropertyInquiry } from "@/modules/appointments/hooks/useCreatePropertyInquiry";
import { createAppointmentBookingSchema } from "@/modules/appointments/schema/appointmentSchema";
import type {
  AppointmentBookingFormValues,
  AppointmentMethod,
  UseAppointmentBookingOptions,
} from "@/modules/appointments/types/types";
import {
  combineDateAndTimeToUtcIso,
  DEFAULT_INQUIRY_SOURCE,
  stripEgyptCountryCode,
} from "@/modules/appointments/utils/data";
import { parseApiError } from "@/shared/api/parseApiError";
import { useMyProfile } from "@/shared/hooks/useMyProfile";

const bookingSchema = createAppointmentBookingSchema();

/** Manages appointment inquiry creation, date/time selection, validation, and next-step handoff. */
export function useAppointmentBooking({
  propertyId: propPropertyId,
  onNext,
}: UseAppointmentBookingOptions = {}) {
  const t = useTranslations("appointments.booking");
  const searchParams = useSearchParams();
  const resolvedPropertyId =
    propPropertyId ?? searchParams.get("propertyId")?.trim() ?? "";

  const createInquiryMutation = useCreatePropertyInquiry();
  const { data: profile, isLoading: isLoadingProfile } = useMyProfile();
  const hasPrefilledProfileRef = useRef(false);

  const form = useForm<AppointmentBookingFormValues>({
    resolver: yupResolver(bookingSchema),
    defaultValues: {
      date: "",
      startTime: "",
      endTime: "",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      notes: "",
      method: "",
    },
    mode: "onTouched",
  });

  const fullNameFromProfile = profile
    ? [profile.firstName, profile.lastName].filter(Boolean).join(" ").trim() ||
      profile.userName
    : "";

  const lockedFields = {
    contactName: Boolean(fullNameFromProfile),
    contactEmail: Boolean(profile?.email),
    contactPhone: Boolean(profile?.phoneNumber),
  };

  // Auto-fill contact details once from the authenticated user's profile without overwriting edits.
  useEffect(() => {
    if (!profile || hasPrefilledProfileRef.current) return;
    hasPrefilledProfileRef.current = true;

    if (fullNameFromProfile && !form.getValues("contactName")) {
      form.setValue("contactName", fullNameFromProfile, { shouldValidate: false });
    }
    if (profile.email && !form.getValues("contactEmail")) {
      form.setValue("contactEmail", profile.email, { shouldValidate: false });
    }
    if (profile.phoneNumber && !form.getValues("contactPhone")) {
      form.setValue("contactPhone", stripEgyptCountryCode(profile.phoneNumber), {
        shouldValidate: false,
      });
    }
  }, [form, fullNameFromProfile, profile]);

  const { errors } = form.formState;

  const selectedDate = useWatch({ control: form.control, name: "date" });
  const selectedStartTime = useWatch({ control: form.control, name: "startTime" });
  const selectedEndTime = useWatch({ control: form.control, name: "endTime" });
  const selectedMethod = useWatch({ control: form.control, name: "method" });

  function selectDate(date: string) {
    form.setValue("date", date, { shouldValidate: true, shouldTouch: true });
  }

  function selectStartTime(startTime: string) {
    form.setValue("startTime", startTime, {
      shouldValidate: true,
      shouldTouch: true,
    });

    const currentEndTime = form.getValues("endTime");
    if (currentEndTime && currentEndTime <= startTime) {
      form.setValue("endTime", "", {
        shouldValidate: false,
        shouldTouch: false,
      });
    }
  }

  function selectEndTime(endTime: string) {
    form.setValue("endTime", endTime, {
      shouldValidate: true,
      shouldTouch: true,
    });
  }

  function selectMethod(method: AppointmentMethod) {
    form.setValue("method", method, {
      shouldValidate: true,
      shouldTouch: true,
    });
  }

  function translateValidationKey(message?: string): string | undefined {
    if (!message) return undefined;
    const key = `validation.${message}`;
    return t.has(key) ? t(key) : message;
  }

  function getFieldError(
    field: keyof AppointmentBookingFormValues,
  ): string | undefined {
    return translateValidationKey(errors[field]?.message);
  }

  const onSubmit = form.handleSubmit(
    async (values) => {
      if (!resolvedPropertyId) {
        toast.error(t("errors.missingProperty"));
        return;
      }

      const method = values.method as AppointmentMethod;
      const trimmedNotes = values.notes.trim();

      try {
        const inquiry = await createInquiryMutation.mutateAsync({
          propertyId: resolvedPropertyId,
          contactName: values.contactName.trim(),
          contactEmail: values.contactEmail.trim(),
          contactPhone: values.contactPhone.trim(),
          message: trimmedNotes || t("defaultInquiryMessage"),
          source: DEFAULT_INQUIRY_SOURCE,
        });

        onNext?.({
          inquiryId: inquiry.id,
          scheduledAtUtc: combineDateAndTimeToUtcIso(values.date, values.startTime),
          endsAtUtc: combineDateAndTimeToUtcIso(values.date, values.endTime),
          method,
          notes: trimmedNotes || null,
        });
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 409) {
          toast.error(t("errors.activeInquiryExists"));
          return;
        }
        const parsed = parseApiError(error, t("errors.submitFailed"));
        toast.error(parsed.formMessage ?? t("errors.submitFailed"));
      }
    },
    (submitErrors: FieldErrors<AppointmentBookingFormValues>) => {
      if (submitErrors.contactName) {
        document.getElementById("booking-full-name")?.focus();
      } else if (submitErrors.contactPhone) {
        document.getElementById("booking-phone")?.focus();
      } else if (submitErrors.contactEmail) {
        document.getElementById("booking-email")?.focus();
      } else if (submitErrors.method) {
        document.querySelector<HTMLInputElement>('input[name="method"]')?.focus();
      } else if (submitErrors.date) {
        document
          .querySelector<HTMLButtonElement>("[data-calendar-day]:not(:disabled)")
          ?.focus();
      } else if (submitErrors.startTime) {
        document.getElementById("appointment-start-time-hour")?.focus();
      } else if (submitErrors.endTime) {
        document.getElementById("appointment-end-time-hour")?.focus();
      }
    },
  );

  return {
    form,
    propertyId: resolvedPropertyId,
    selectedDate,
    selectedStartTime,
    selectedEndTime,
    selectedMethod,
    isSubmitting: createInquiryMutation.isPending,
    isLoadingProfile,
    lockedFields,
    selectDate,
    selectStartTime,
    selectEndTime,
    selectMethod,
    getFieldError,
    onSubmit,
  };
}
