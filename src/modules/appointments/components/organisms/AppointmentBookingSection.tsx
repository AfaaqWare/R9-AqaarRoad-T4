"use client";

import { useTranslations } from "next-intl";
import { MethodOptionCard } from "@/modules/appointments/components/atoms/MethodOptionCard";
import { AppointmentCalendarPicker } from "@/modules/appointments/components/molecules/AppointmentCalendarPicker";
import { useAppointmentBooking } from "@/modules/appointments/hooks/useAppointmentBooking";
import type { AppointmentBookingProps } from "@/modules/appointments/types/types";
import { INQUIRY_SOURCE_OPTIONS } from "@/modules/appointments/utils/data";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";
import { Button } from "@/shared/components/ui/button";

// Two-column appointment booking form matching the Figma layout (form + calendar/time).
export function AppointmentBookingSection({
  propertyId,
  onNext,
}: AppointmentBookingProps) {
  const t = useTranslations("appointments.booking");
  const {
    form,
    selectedDate,
    selectedStartTime,
    selectedEndTime,
    selectedSource,
    isSubmitting,
    selectDate,
    selectStartTime,
    selectEndTime,
    selectSource,
    getFieldError,
    onSubmit,
  } = useAppointmentBooking({ propertyId, onNext });

  const { register } = form;
  const nameError = getFieldError("contactName");
  const phoneError = getFieldError("contactPhone");
  const emailError = getFieldError("contactEmail");
  const sourceError = getFieldError("source");

  return (
    <section className="w-full ds-bg py-12 md:py-16">
      <form
        onSubmit={onSubmit}
        noValidate
        className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-10 px-4 lg:grid-cols-2 lg:gap-12"
      >
        {/* Booking Form */}
        <div className="flex flex-col gap-6 text-start">
          <div className="flex flex-col gap-2">
            <Title as="h2" size="md">
              {t("form.title")}
            </Title>
            <Text size="lg" weight="bold" tone="title">
              {t("form.subtitle")}
            </Text>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="booking-full-name"
                className="text-lg font-bold ds-text-blue-dark-hover"
              >
                {t("form.fullNameLabel")}
              </label>
              <input
                id="booking-full-name"
                placeholder={t("form.fullNamePlaceholder")}
                className="h-12 w-full rounded-2xl border-0 bg-[#f5f2e8] px-4 text-sm font-medium text-[#1c2638] placeholder:text-[#5e5d5d] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

            <div className="flex flex-col gap-2">
              <label
                htmlFor="booking-phone"
                className="text-lg font-bold ds-text-blue-dark-hover"
              >
                {t("form.phoneLabel")}
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder={t("form.phonePlaceholder")}
                className="h-12 w-full rounded-2xl border-0 bg-[#f5f2e8] px-4 text-sm font-medium text-[#1c2638] placeholder:text-[#5e5d5d] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

          <div className="flex flex-col gap-2">
            <label
              htmlFor="booking-email"
              className="text-lg font-bold ds-text-blue-dark-hover"
            >
              {t("form.emailLabel")}
            </label>
            <input
              id="booking-email"
              type="email"
              placeholder={t("form.emailPlaceholder")}
              className="h-12 w-full rounded-xl border-0 bg-[#f5f2e8] px-4 text-sm font-medium text-[#1c2638] placeholder:text-[#5e5d5d] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

          <div className="flex flex-col gap-2">
            <label
              htmlFor="booking-notes"
              className="text-lg font-bold ds-text-blue-dark-hover"
            >
              {t("form.notesLabel")}
            </label>
            <textarea
              id="booking-notes"
              rows={5}
              placeholder={t("form.notesPlaceholder")}
              className="w-full rounded-xl border-0 bg-[#f5f2e8] px-4 py-3 text-sm font-medium text-[#1c2638] placeholder:text-[#5e5d5d] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...register("notes")}
            />
          </div>

          {/* Appointment Method (3 mapped sources) */}
          <div className="flex flex-col gap-2">
            <div
              role="radiogroup"
              aria-label={t("form.methodsLabel")}
              aria-invalid={sourceError ? true : undefined}
              aria-describedby={sourceError ? "booking-source-error" : undefined}
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {INQUIRY_SOURCE_OPTIONS.map((item) => (
                <MethodOptionCard
                  key={item.source}
                  name="source"
                  value={item.source}
                  iconKey={item.labelKey}
                  label={t(`methods.${item.labelKey}`)}
                  selected={selectedSource === item.source}
                  onSelect={() => selectSource(item.source)}
                />
              ))}
            </div>
            {sourceError && (
              <p id="booking-source-error" role="alert" className="text-xs font-medium ds-text-error">
                {sourceError}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="mx-auto mt-3 h-[68px] w-full max-w-[404px] rounded-xl bg-[#b9a666] text-2xl font-medium text-[#f5f2e8] hover:bg-[#a69458]"
          >
            {isSubmitting ? t("form.submittingButton") : t("form.submitButton")}
          </Button>
        </div>

        {/* Calendar & Time Picker */}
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
      </form>
    </section>
  );
}
