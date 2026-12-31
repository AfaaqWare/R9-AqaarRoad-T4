"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { TimePickerField } from "@/modules/appointments/components/atoms/TimePickerField";
import type { AppointmentCalendarPickerProps } from "@/modules/appointments/types/types";
import {
  buildCalendarGrid,
  getLocalizedWeekdays,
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
      new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      }).format(new Date(viewYear, viewMonth, 1)),
    [locale, viewMonth, viewYear],
  );

  const weekdays = useMemo(() => getLocalizedWeekdays(locale), [locale]);

  const dayLabelFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    [locale],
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
        <Title as="h2" className="text-[28px] leading-7 font-bold tracking-normal text-start">
          {t("title")}
        </Title>
        <Text size="lg" weight="semibold">
          {t("subtitle")}
        </Text>
      </div>

      {/* Calendar Card */}
      <div className="overflow-hidden rounded-[10px] border ds-border-calendar bg-white ds-shadow-sm">
        {/* Month Header */}
        <div
          dir="ltr"
          className="flex items-center justify-between ds-bg-calendar-header px-4 py-3"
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
        <div dir="ltr" className="grid grid-cols-7 border-b ds-border-calendar bg-white">
          {weekdays.map((day, index) => (
            <div
              key={`${index}-${day}`}
              className={cn(
                "border-e ds-border-calendar py-2 text-center text-xs font-medium last:border-e-0",
                index === 6 ? "ds-text-calendar-saturday" : "ds-text-calendar-weekday",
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
            const fullDateLabel = dayLabelFormatter.format(
              new Date(`${cell.isoDate}T00:00:00`),
            );

            return (
              <button
                key={cell.isoDate}
                type="button"
                data-calendar-day=""
                disabled={isDisabled}
                aria-pressed={isSelected}
                aria-label={fullDateLabel}
                onClick={() => onSelectDate(cell.isoDate)}
                className={cn(
                  "flex h-14 items-center justify-center border-b border-e ds-border-calendar text-[13px] font-medium ds-transition-fast",
                  isSelected
                    ? "rounded-xl border ds-border-primary ds-bg-secondary text-white"
                    : isDisabled
                      ? "cursor-not-allowed ds-text-calendar-muted"
                      : cell.isCurrentMonth
                        ? cn(
                            "cursor-pointer hover:ds-bg-primary-300",
                            isSaturday ? "ds-text-calendar-saturday" : "ds-text-blue-dark-hover",
                          )
                        : "cursor-pointer ds-text-calendar-muted hover:ds-bg-primary-300",
                )}
              >
                {cell.dayNumber}
              </button>
            );
          })}
        </div>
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
