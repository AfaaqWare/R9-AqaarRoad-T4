"use client";

import { useEffect, useRef } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { isAxiosError } from "axios";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { toast } from "sonner";
import { useCreatePropertyInquiry } from "@/modules/appointments/hooks/useCreatePropertyInquiry";
import { useMyProfile } from "@/modules/appointments/hooks/useMyProfile";
import { createAppointmentBookingSchema } from "@/modules/appointments/schema/appointmentSchema";
import type {
  AppointmentBookingFormValues,
  InquirySource,
  UseAppointmentBookingOptions,
} from "@/modules/appointments/types/types";
import {
  combineDateAndTimeToUtcIso,
  SOURCE_TO_METHOD_MAP,
} from "@/modules/appointments/utils/data";
import { parseApiError } from "@/shared/api/parseApiError";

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
  const { data: profile } = useMyProfile();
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
      source: "",
    },
    mode: "onTouched",
  });

  // Auto-fill contact details once from the authenticated user's profile without overwriting edits.
  useEffect(() => {
    if (!profile || hasPrefilledProfileRef.current) return;
    hasPrefilledProfileRef.current = true;

    const fullName =
      [profile.firstName, profile.lastName].filter(Boolean).join(" ").trim() ||
      profile.userName;

    if (fullName && !form.getValues("contactName")) {
      form.setValue("contactName", fullName, { shouldValidate: false });
    }
    if (profile.email && !form.getValues("contactEmail")) {
      form.setValue("contactEmail", profile.email, { shouldValidate: false });
    }
    if (profile.phoneNumber && !form.getValues("contactPhone")) {
      form.setValue("contactPhone", profile.phoneNumber, { shouldValidate: false });
    }
  }, [form, profile]);

  const { errors } = form.formState;

  const selectedDate = useWatch({ control: form.control, name: "date" });
  const selectedStartTime = useWatch({ control: form.control, name: "startTime" });
  const selectedEndTime = useWatch({ control: form.control, name: "endTime" });
  const selectedSource = useWatch({ control: form.control, name: "source" });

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

  function selectSource(source: InquirySource) {
    form.setValue("source", source, {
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

      const source = values.source as InquirySource;
      const trimmedNotes = values.notes.trim();

      try {
        const inquiry = await createInquiryMutation.mutateAsync({
          propertyId: resolvedPropertyId,
          contactName: values.contactName.trim(),
          contactEmail: values.contactEmail.trim(),
          contactPhone: values.contactPhone.trim(),
          message: trimmedNotes || t("defaultInquiryMessage"),
          source,
        });

        const nextPayload = {
          inquiryId: inquiry.id,
          scheduledAtUtc: combineDateAndTimeToUtcIso(values.date, values.startTime),
          endsAtUtc: combineDateAndTimeToUtcIso(values.date, values.endTime),
          method: SOURCE_TO_METHOD_MAP[source],
          notes: trimmedNotes || null,
        };
        console.log("Appointment next step payload:", nextPayload);
        onNext?.(nextPayload);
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
      const firstKey =
        submitErrors.date?.message ??
        submitErrors.startTime?.message ??
        submitErrors.endTime?.message ??
        submitErrors.contactName?.message ??
        submitErrors.contactPhone?.message ??
        submitErrors.contactEmail?.message ??
        submitErrors.source?.message;

      const message = translateValidationKey(firstKey);
      if (message) {
        toast.error(message);
      }
    },
  );

  return {
    form,
    propertyId: resolvedPropertyId,
    selectedDate,
    selectedStartTime,
    selectedEndTime,
    selectedSource,
    isSubmitting: createInquiryMutation.isPending,
    selectDate,
    selectStartTime,
    selectEndTime,
    selectSource,
    getFieldError,
    onSubmit,
  };
}
