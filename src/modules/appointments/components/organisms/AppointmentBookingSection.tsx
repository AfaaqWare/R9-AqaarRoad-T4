"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { EmptyState, LoadingState } from "@/core/ui-states";
import { MethodOptionCard } from "@/modules/appointments/components/atoms/MethodOptionCard";
import { AppointmentCalendarPicker } from "@/modules/appointments/components/molecules/AppointmentCalendarPicker";
import { useAppointmentBooking } from "@/modules/appointments/hooks/useAppointmentBooking";
import type { AppointmentBookingProps } from "@/modules/appointments/types/types";
import { APPOINTMENT_METHOD_OPTIONS } from "@/modules/appointments/utils/data";
import InputForm from "@/shared/components/atoms/inputForm";
import { Text } from "@/shared/components/atoms/Text";
import TextareaForm from "@/shared/components/atoms/TextareaForm";
import { Title } from "@/shared/components/atoms/Title";
import { Button, buttonVariants } from "@/shared/components/ui/button";

// Two-column appointment booking form matching the Figma layout (form + calendar/time).
export function AppointmentBookingSection({
  propertyId,
  onNext,
}: AppointmentBookingProps) {
  const t = useTranslations("appointments.booking");
  const {
    form,
    propertyId: resolvedPropertyId,
    selectedDate,
    selectedStartTime,
    selectedEndTime,
    selectedMethod,
    isSubmitting,
    isLoadingProfile,
    lockedFields,
    selectDate,
    selectStartTime,
    selectEndTime,
    selectMethod,
    getFieldError,
    onSubmit,
  } = useAppointmentBooking({ propertyId, onNext });

  if (!resolvedPropertyId) {
    return (
      <section className="w-full ds-bg px-4 py-12 md:py-16">
        <EmptyState
          variant="bordered"
          message={t("errors.missingProperty")}
          action={
            <Link
              href="/properties"
              className={buttonVariants({ variant: "secondary", size: "xl" })}
            >
              {t("errors.browseProperties")}
            </Link>
          }
        />
      </section>
    );
  }

  if (isLoadingProfile) {
    return (
      <section className="w-full ds-bg py-12 md:py-16">
        <LoadingState />
      </section>
    );
  }

  const { register } = form;
  const nameError = getFieldError("contactName");
  const phoneError = getFieldError("contactPhone");
  const emailError = getFieldError("contactEmail");
  const methodError = getFieldError("method");

  return (
    <section className="w-full ds-bg py-12 md:py-16">
      <form
        onSubmit={onSubmit}
        noValidate
        className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-10 px-4 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-6"
      >
        {/* Booking Form */}
        <div className="flex flex-col gap-6 text-start lg:col-start-1 lg:row-start-1">
          <div className="flex flex-col gap-2">
            <Title as="h2" className="text-[28px] leading-7 font-bold tracking-normal text-start">
              {t("form.title")}
            </Title>
            <Text size="lg" weight="bold" tone="title">
              {t("form.subtitle")}
            </Text>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <InputForm
                id="booking-full-name"
                label={t("form.fullNameLabel")}
                labelClassName="text-md leading-none font-bold tracking-normal text-start"
                wrapperClassName="gap-2"
                placeholder={t("form.fullNamePlaceholder")}
                variant="property"
                readOnly={lockedFields.contactName}
                className={lockedFields.contactName ? "cursor-not-allowed opacity-75" : undefined}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "booking-name-error" : undefined}
                {...register("contactName")}
              />
              {nameError && (
                <p id="booking-name-error" role="alert" className="text-xs font-medium ds-text-error">
                  {nameError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <InputForm
                id="booking-phone"
                type="tel"
                label={t("form.phoneLabel")}
                labelClassName="text-md leading-none font-bold tracking-normal text-start"
                wrapperClassName="gap-2"
                placeholder={t("form.phonePlaceholder")}
                variant="property"
                readOnly={lockedFields.contactPhone}
                className={lockedFields.contactPhone ? "cursor-not-allowed opacity-75" : undefined}
                aria-invalid={Boolean(phoneError)}
                aria-describedby={phoneError ? "booking-phone-error" : undefined}
                {...register("contactPhone")}
              />
              {phoneError && (
                <p id="booking-phone-error" role="alert" className="text-xs font-medium ds-text-error">
                  {phoneError}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <InputForm
              id="booking-email"
              type="email"
              label={t("form.emailLabel")}
              labelClassName="text-md leading-none font-bold tracking-normal text-start"
              wrapperClassName="gap-2"
              placeholder={t("form.emailPlaceholder")}
              variant="property"
              readOnly={lockedFields.contactEmail}
              className={lockedFields.contactEmail ? "cursor-not-allowed opacity-75" : undefined}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "booking-email-error" : undefined}
              {...register("contactEmail")}
            />
            {emailError && (
              <p id="booking-email-error" role="alert" className="text-xs font-medium ds-text-error">
                {emailError}
              </p>
            )}
          </div>

          <TextareaForm
            id="booking-notes"
            rows={5}
            label={t("form.notesLabel")}
            labelClassName="text-md leading-none font-bold tracking-normal text-start"
            wrapperClassName="gap-2"
            placeholder={t("form.notesPlaceholder")}
            variant="property"
            {...register("notes")}
          />

          {/* Appointment Method (3 mapped sources) */}
          <div className="flex flex-col gap-2">
            <div
              role="radiogroup"
              aria-label={t("form.methodsLabel")}
              aria-invalid={methodError ? true : undefined}
              aria-describedby={methodError ? "booking-method-error" : undefined}
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {APPOINTMENT_METHOD_OPTIONS.map((item) => (
                <MethodOptionCard
                  key={item.method}
                  name="method"
                  value={item.method}
                  iconKey={item.labelKey}
                  label={t(`methods.${item.labelKey}`)}
                  selected={selectedMethod === item.method}
                  onSelect={() => selectMethod(item.method)}
                />
              ))}
            </div>
            {methodError && (
              <p id="booking-method-error" role="alert" className="text-xs font-medium ds-text-error">
                {methodError}
              </p>
            )}
          </div>
        </div>

        {/* Calendar & Time Picker */}
        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <AppointmentCalendarPicker
            selectedDate={selectedDate}
            startTime={selectedStartTime}
            endTime={selectedEndTime}
            onSelectDate={selectDate}
            onSelectStartTime={selectStartTime}
            onSelectEndTime={selectEndTime}
            dateError={getFieldError("date")}
            startTimeError={getFieldError("startTime")}
            endTimeError={getFieldError("endTime")}
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mx-auto h-[68px] w-full max-w-[404px] rounded-xl ds-bg-primary text-2xl font-medium text-(--gold-light-hover) hover:bg-(--gold-normal-hover) lg:col-start-1 lg:row-start-2 lg:mt-3"
        >
          {isSubmitting ? t("form.submittingButton") : t("form.submitButton")}
        </Button>
      </form>
    </section>
  );
}
