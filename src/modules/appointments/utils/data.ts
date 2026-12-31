import type {
  AppointmentMethodOption,
  BookingBenefitItem,
  CalendarDayCell,
  InquirySource,
  TimePeriod,
} from "@/modules/appointments/types/types";

export const DEFAULT_INQUIRY_SOURCE: InquirySource = "Website";

export const APPOINTMENT_METHOD_OPTIONS: readonly AppointmentMethodOption[] = [
  { method: "VideoCall", labelKey: "videoCall" },
  { method: "PhoneCall", labelKey: "phoneCall" },
  { method: "InPerson", labelKey: "inPerson" },
];

export const BOOKING_BENEFITS: readonly BookingBenefitItem[] = [
  { key: "fastBooking" },
  { key: "flexibleTimes" },
  { key: "certifiedExperts" },
  { key: "followUp" },
];

export function getLocalizedWeekdays(locale: string): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
  // Jan 4–10, 2026 runs Sunday through Saturday.
  return Array.from({ length: 7 }, (_, i) =>
    formatter.format(new Date(2026, 0, 4 + i)),
  );
}

export const HOURS_12 = Array.from({ length: 12 }, (_, i) => i + 1);

export const MINUTES_60 = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0"),
);

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function buildCalendarGrid(year: number, month: number): CalendarDayCell[] {
  const todayIso = formatIsoDate(new Date());
  const firstOfMonth = new Date(year, month, 1);
  const startDayOfWeek = firstOfMonth.getDay();
  const gridStart = new Date(year, month, 1 - startDayOfWeek);

  const cells: CalendarDayCell[] = [];
  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + i,
    );
    const isoDate = formatIsoDate(cellDate);
    cells.push({
      isoDate,
      dayNumber: cellDate.getDate(),
      isCurrentMonth: cellDate.getMonth() === month,
      isPast: isoDate < todayIso,
    });
  }
  return cells;
}

export function parse24HourTo12Hour(time24: string): {
  hour12: number;
  minute: string;
  period: TimePeriod;
} {
  if (!time24 || !time24.includes(":")) {
    return { hour12: 10, minute: "00", period: "AM" };
  }
  const [rawH, rawM] = time24.split(":");
  const h24 = Number(rawH);
  const period: TimePeriod = h24 >= 12 ? "PM" : "AM";
  const hour12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return { hour12, minute: rawM.padStart(2, "0"), period };
}

export function format12HourTo24Hour(
  hour12: number,
  minute: string,
  period: TimePeriod,
): string {
  let h24 = hour12 % 12;
  if (period === "PM") h24 += 12;
  return `${String(h24).padStart(2, "0")}:${minute.padStart(2, "0")}`;
}

export function combineDateAndTimeToUtcIso(date: string, time: string): string {
  const localDateTime = new Date(`${date}T${time}:00`);
  return localDateTime.toISOString();
}

export function isEndTimeAfterStartTime(startTime: string, endTime: string): boolean {
  if (!startTime || !endTime) return true;
  return endTime > startTime;
}

export function stripEgyptCountryCode(phone: string): string {
  const cleaned = phone.replace(/[\s-]/g, "");
  if (cleaned.startsWith("+200")) return cleaned.slice(3);
  if (cleaned.startsWith("+20")) {
    const local = cleaned.slice(3);
    return local.startsWith("0") ? local : `0${local}`;
  }
  return cleaned;
}
