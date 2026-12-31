import * as yup from "yup";
import type {
  AppointmentBookingFormValues,
  AppointmentMethod,
} from "@/modules/appointments/types/types";
import { isEndTimeAfterStartTime } from "@/modules/appointments/utils/data";

const EGYPT_PHONE_REGEX = /^(?:\+20|0)1[0125]\d{8}$/;

/** Creates the Yup validation schema for appointment booking returning translation keys. */
export function createAppointmentBookingSchema(): yup.ObjectSchema<AppointmentBookingFormValues> {
  return yup.object({
    date: yup.string().trim().required("dateRequired"),
    startTime: yup.string().trim().required("startTimeRequired"),
    endTime: yup
      .string()
      .trim()
      .required("endTimeRequired")
      .test("is-after-start", "endTimeAfterStart", function (value) {
        const startTime = (this.parent.startTime as string | undefined) ?? "";
        return isEndTimeAfterStartTime(startTime, value ?? "");
      }),
    contactName: yup.string().trim().required("contactNameRequired"),
    contactEmail: yup
      .string()
      .trim()
      .required("contactEmailRequired")
      .email("contactEmailInvalid"),
    contactPhone: yup
      .string()
      .trim()
      .required("contactPhoneRequired")
      .matches(EGYPT_PHONE_REGEX, "phoneInvalid"),
    notes: yup.string().default(""),
    method: yup
      .mixed<AppointmentMethod | "">()
      .oneOf(["InPerson", "PhoneCall", "VideoCall"], "sourceRequired")
      .required("sourceRequired"),
  });
}
