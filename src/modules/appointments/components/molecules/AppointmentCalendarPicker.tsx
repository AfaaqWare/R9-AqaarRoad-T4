"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { TimePickerField } from "@/modules/appointments/components/atoms/TimePickerField";
import type { AppointmentCalendarPickerProps } from "@/modules/appointments/types/types";
import {
  buildCalendarGrid,
  CALENDAR_WEEKDAYS,
} from "@/modules/appointments/utils/data";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";

/** Interactive monthly calendar and dynamic 12-hour start/end time picker. */
export function AppointmentCalendarPicker({
  selectedDate,
  startTime,
  endTime,
  onSelectDate,
  onSelectStartTime,
  onSelectEndTime,
  dateError,
  startTimeError,
  endTimeError,
}: AppointmentCalendarPickerProps) {
  const t = useTranslations("appointments.booking.calendar");
  const locale = useLocale();

  const initialDate = useMemo(
    () => (selectedDate ? new Date(`${selectedDate}T00:00:00`) : new Date()),
    [selectedDate],
  );
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  const monthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === "ar" ? "en-US" : locale, {
        month: "long",
        year: "numeric",
      }).format(new Date(viewYear, viewMonth, 1)),
    [locale, viewMonth, viewYear],
  );

  const cells = useMemo(
    () => buildCalendarGrid(viewYear, viewMonth),
    [viewYear, viewMonth],
  );

  function goToPreviousMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function goToNextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1 text-start">
        <Title as="h2" size="md">
          {t("title")}
        </Title>
        <Text size="lg" weight="semibold">
          {t("subtitle")}
        </Text>
      </div>

      {/* Calendar Card */}
      <div className="overflow-hidden rounded-[10px] border border-[#e6e5de] bg-white ds-shadow-sm">
        {/* Month Header */}
        <div
          dir="ltr"
          className="flex items-center justify-between bg-[#f0efe9] px-4 py-3"
        >
          <button
            type="button"
            onClick={goToPreviousMonth}
            aria-label={t("previousMonth")}
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg ds-text-blue-dark-hover ds-transition-fast hover:ds-bg-primary-200"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>

          <span className="text-base font-semibold ds-text-blue-dark-hover">
            {monthLabel}
          </span>

          <button
            type="button"
            onClick={goToNextMonth}
            aria-label={t("nextMonth")}
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg ds-text-blue-dark-hover ds-transition-fast hover:ds-bg-primary-200"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Weekday Headers */}
        <div dir="ltr" className="grid grid-cols-7 border-b border-[#e6e5de] bg-white">
          {CALENDAR_WEEKDAYS.map((day) => (
            <div
              key={day}
              className={cn(
                "border-e border-[#e6e5de] py-2 text-center text-xs font-medium last:border-e-0",
                day === "Sat" ? "text-[#2b6cb0]" : "text-[#4a4a45]",
              )}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div dir="ltr" className="grid grid-cols-7">
          {cells.map((cell, index) => {
            const isSelected = selectedDate === cell.isoDate;
            const isDisabled = cell.isPast;
            const isSaturday = index % 7 === 6;

            return (
              <button
                key={cell.isoDate}
                type="button"
                disabled={isDisabled}
                aria-pressed={isSelected}
                onClick={() => onSelectDate(cell.isoDate)}
                className={cn(
                  "flex h-14 items-center justify-center border-b border-e border-[#e6e5de] text-[13px] font-medium ds-transition-fast",
                  isSelected
                    ? "rounded-xl border ds-border-primary bg-[#2f3f5d] text-white"
                    : isDisabled
                      ? "cursor-not-allowed text-[#c7c6bf]"
                      : cell.isCurrentMonth
                        ? cn(
                          "cursor-pointer hover:ds-bg-primary-300",
                          isSaturday ? "text-[#2b6cb0]" : "ds-text-blue-dark-hover",
                        )
                        : "cursor-pointer text-[#c7c6bf] hover:ds-bg-primary-300",
                )}
              >
                {cell.dayNumber}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm font-semibold ds-text-blue-dark-hover">
        <span
          className="size-3 rounded-[4px] border ds-border-blue-dark-hover bg-[#848e9f]"
          aria-hidden="true"
        />
        <span>{t("bookedLegend")}</span>
      </div>

      {dateError && (
        <p role="alert" className="text-start text-xs font-medium ds-text-error">
          {dateError}
        </p>
      )}

      {/* Dynamic 12h Start & End Time Pickers */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TimePickerField
          id="appointment-start-time"
          label={t("startTimeLabel")}
          value={startTime}
          onChange={onSelectStartTime}
          error={startTimeError}
        />
        <TimePickerField
          id="appointment-end-time"
          label={t("endTimeLabel")}
          value={endTime}
          minTime={startTime || undefined}
          onChange={onSelectEndTime}
          error={endTimeError}
        />
      </div>
    </div>
  );
}
