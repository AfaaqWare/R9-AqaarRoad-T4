export type InquirySource = "Website" | "PhoneCall" | "Referral";

export type AppointmentMethod = "InPerson" | "PhoneCall" | "VideoCall";

export type InquiryMethodKey = "inPerson" | "phoneCall" | "videoCall";

export interface AppointmentMethodOption {
  method: AppointmentMethod;
  labelKey: InquiryMethodKey;
}

export type BookingBenefitKey =
  | "fastBooking"
  | "flexibleTimes"
  | "certifiedExperts"
  | "followUp";

export interface BookingBenefitItem {
  key: BookingBenefitKey;
}

export interface CreatePropertyInquiryRequest {
  propertyId: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  message: string;
  source: InquirySource;
}

export interface CreatePropertyInquiryResponse {
  id: string;
  propertyId: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  message: string;
  status: string;
  source: InquirySource;
  createdAtUtc: string;
}

export interface AppointmentBookingFormValues {
  date: string;
  startTime: string;
  endTime: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  notes: string;
  method: AppointmentMethod | "";
}

/** Props passed to the next appointment step matching ScheduleAppointmentRequest. */
export interface AppointmentBookingNextPayload {
  inquiryId: string;
  scheduledAtUtc: string;
  endsAtUtc: string;
  method: AppointmentMethod;
  notes: string | null;
}

export interface UseAppointmentBookingOptions {
  propertyId?: string;
  onNext?: (payload: AppointmentBookingNextPayload) => void;
}

export interface AppointmentBookingProps {
  propertyId?: string;
  onNext?: (payload: AppointmentBookingNextPayload) => void;
}

export type TimePeriod = "AM" | "PM";

export interface CalendarDayCell {
  isoDate: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isPast: boolean;
}

export interface MethodOptionCardProps {
  name: string;
  value: AppointmentMethod;
  label: string;
  iconKey: InquiryMethodKey;
  selected: boolean;
  onSelect: () => void;
  className?: string;
}

export interface BookingBenefitCardProps {
  benefitKey: BookingBenefitKey;
  title: string;
  description: string;
  className?: string;
}

export interface TimePickerFieldProps {
  id: string;
  label: string;
  value: string;
  minTime?: string;
  onChange: (value: string) => void;
  error?: string;
}

export interface AppointmentCalendarPickerProps {
  selectedDate: string;
  startTime: string;
  endTime: string;
  onSelectDate: (date: string) => void;
  onSelectStartTime: (time: string) => void;
  onSelectEndTime: (time: string) => void;
  dateError?: string;
  startTimeError?: string;
  endTimeError?: string;
}
