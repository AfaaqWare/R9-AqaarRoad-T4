"use client";

import { useTranslations } from "next-intl";
import { ClockIcon } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import type { TimePeriod, TimePickerFieldProps } from "@/modules/appointments/types/types";
import {
  format12HourTo24Hour,
  HOURS_12,
  MINUTES_60,
  parse24HourTo12Hour,
} from "@/modules/appointments/utils/data";

function isTimeAllowed(candidate24: string, minTime?: string): boolean {
  if (!minTime) return true;
  return candidate24 > minTime;
}

/** Dynamic 12-hour styled time picker (Hour, Minute, AM/PM) emitting 24h HH:mm strings. */
export function TimePickerField({
  id,
  label,
  value,
  minTime,
  onChange,
  error,
}: TimePickerFieldProps) {
  const t = useTranslations("appointments.booking.calendar");
  const hasValue = Boolean(value);
  const { hour12, minute, period } = parse24HourTo12Hour(value);

  function isPeriodDisabled(p: TimePeriod): boolean {
    if (!minTime) return false;
    const maxTimeInPeriod = p === "AM" ? "11:59" : "23:59";
    return !isTimeAllowed(maxTimeInPeriod, minTime);
  }

  function isHourDisabled(h: number, p: TimePeriod = period): boolean {
    if (!minTime) return false;
    return !isTimeAllowed(format12HourTo24Hour(h, "59", p), minTime);
  }

  function isMinuteDisabled(m: string, h: number = hour12, p: TimePeriod = period): boolean {
    if (!minTime) return false;
    return !isTimeAllowed(format12HourTo24Hour(h, m, p), minTime);
  }

  function handleHourChange(nextHour: number) {
    const candidate = format12HourTo24Hour(nextHour, minute, period);
    if (isTimeAllowed(candidate, minTime)) {
      onChange(candidate);
      return;
    }
    const firstValidMinute = MINUTES_60.find((m) => !isMinuteDisabled(m, nextHour, period));
    if (firstValidMinute) {
      onChange(format12HourTo24Hour(nextHour, firstValidMinute, period));
    }
  }

  function handleMinuteChange(nextMinute: string) {
    const candidate = format12HourTo24Hour(hour12, nextMinute, period);
    if (isTimeAllowed(candidate, minTime)) {
      onChange(candidate);
    }
  }

  function handlePeriodChange(nextPeriod: TimePeriod) {
    if (isPeriodDisabled(nextPeriod)) return;
    const candidate = format12HourTo24Hour(hour12, minute, nextPeriod);
    if (isTimeAllowed(candidate, minTime)) {
      onChange(candidate);
      return;
    }
    const firstValidHour = HOURS_12.find((h) => !isHourDisabled(h, nextPeriod));
    if (firstValidHour === undefined) return;
    const firstValidMinute =
      MINUTES_60.find((m) => !isMinuteDisabled(m, firstValidHour, nextPeriod)) ?? "00";
    onChange(format12HourTo24Hour(firstValidHour, firstValidMinute, nextPeriod));
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={`${id}-hour`}
        className="flex items-center gap-1.5 text-sm font-bold ds-text-blue-dark-hover"
      >
        <ClockIcon className="size-4 ds-text-gold-dark" aria-hidden="true" />
        <span>{label}</span>
      </label>

      <div
        className={cn(
          "flex items-center gap-1.5 rounded-xl border bg-white p-1.5 ds-transition-fast",
          error ? "border-(--color-error)" : "ds-border-primary-200",
        )}
      >
        <select
          id={`${id}-hour`}
          aria-label={t("hourLabel")}
          value={hasValue ? hour12 : ""}
          onChange={(e) => handleHourChange(Number(e.target.value))}
          className="h-9 flex-1 cursor-pointer rounded-lg ds-bg px-2 text-center text-sm font-bold ds-text-blue-dark-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {!hasValue && (
            <option value="" disabled>
              --
            </option>
          )}
          {HOURS_12.map((h) => (
            <option key={h} value={h} disabled={isHourDisabled(h)}>
              {String(h).padStart(2, "0")}
            </option>
          ))}
        </select>

        <span className="font-bold ds-text-blue-dark-hover" aria-hidden="true">
          :
        </span>

        <select
          id={`${id}-minute`}
          aria-label={t("minuteLabel")}
          value={hasValue ? minute : ""}
          onChange={(e) => handleMinuteChange(e.target.value)}
          className="h-9 flex-1 cursor-pointer rounded-lg ds-bg px-2 text-center text-sm font-bold ds-text-blue-dark-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {!hasValue && (
            <option value="" disabled>
              --
            </option>
          )}
          {MINUTES_60.map((m) => (
            <option key={m} value={m} disabled={isMinuteDisabled(m)}>
              {m}
            </option>
          ))}
        </select>

        <div className="flex overflow-hidden rounded-lg border ds-border-primary-200">
          {(["AM", "PM"] as const).map((p) => {
            const isActive = hasValue && period === p;
            const disabled = isPeriodDisabled(p);
            return (
              <button
                key={p}
                type="button"
                disabled={disabled}
                onClick={() => handlePeriodChange(p)}
                className={cn(
                  "h-9 px-2.5 text-xs font-bold ds-transition-fast",
                  disabled
                    ? "cursor-not-allowed ds-bg text-muted-foreground/40"
                    : isActive
                      ? "cursor-pointer ds-bg-blue-dark text-white"
                      : "cursor-pointer ds-bg ds-text-blue-dark-hover hover:ds-bg-primary-200",
                )}
              >
                {t(p === "AM" ? "am" : "pm")}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <p role="alert" className="text-start text-xs font-medium ds-text-error">
          {error}
        </p>
      )}
    </div>
  );
}
