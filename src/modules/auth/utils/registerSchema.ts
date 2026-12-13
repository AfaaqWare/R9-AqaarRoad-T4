import * as yup from "yup";
import type { RegisterFormValues, UserRole } from "@/modules/auth/types/auth.types";

export type RegisterValidationKey =
  | "firstNameRequired"
  | "lastNameRequired"
  | "usernameRequired"
  | "emailRequired"
  | "emailInvalid"
  | "phoneRequired"
  | "nationalIdRequired"
  | "nationalIdInvalid"
  | "passwordRequired"
  | "passwordMinRegister"
  | "passwordUppercase"
  | "passwordLowercase"
  | "passwordSpecial"
  | "confirmPasswordRequired"
  | "passwordsMismatch"
  | "roleRequired"
  | "acceptTermsRequired";

export type RegisterValidationTranslator = (key: RegisterValidationKey) => string;

/** Creates the localized Yup validation schema for the registration form. */
export function createRegisterSchema(
  t: RegisterValidationTranslator,
): yup.ObjectSchema<RegisterFormValues> {
  return yup.object({
    firstName: yup.string().trim().required(t("firstNameRequired")),
    lastName: yup.string().trim().required(t("lastNameRequired")),
    userName: yup.string().trim().required(t("usernameRequired")),
    email: yup
      .string()
      .trim()
      .required(t("emailRequired"))
      .email(t("emailInvalid")),
    phoneNumber: yup.string().trim().required(t("phoneRequired")),
    nationalId: yup
      .string()
      .trim()
      .required(t("nationalIdRequired"))
      .matches(/^\d{14}$/, t("nationalIdInvalid")),
    password: yup
      .string()
      .required(t("passwordRequired"))
      .min(8, t("passwordMinRegister"))
      .matches(/[A-Z]/, t("passwordUppercase"))
      .matches(/[a-z]/, t("passwordLowercase"))
      .matches(/[^A-Za-z0-9]/, t("passwordSpecial")),
    confirmPassword: yup
      .string()
      .required(t("confirmPasswordRequired"))
      .oneOf([yup.ref("password")], t("passwordsMismatch")),
    role: yup
      .mixed<UserRole>()
      .oneOf(["buyer", "seller"], t("roleRequired"))
      .required(t("roleRequired")),
    acceptTerms: yup
      .boolean()
      .oneOf([true], t("acceptTermsRequired"))
      .required(t("acceptTermsRequired")),
  });
}
