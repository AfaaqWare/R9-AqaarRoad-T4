import * as yup from "yup";
import type {
  LoginFormValues,
  LoginValidationTranslator,
} from "@/modules/auth/types/login.types";
import type {
  RegisterFormValues,
  RegisterValidationTranslator,
  UserRole,
} from "@/modules/auth/types/auth.types";

/** Creates the Yup validation schema returning translation keys (or translated messages when `t` is passed). */
export function createRegisterSchema(
  t: RegisterValidationTranslator = (key) => key,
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


/** Creates the Yup login validation schema returning translation keys (or translated messages when `t` is passed). */
export function createLoginSchema(
  t: LoginValidationTranslator = (key) => key,
): yup.ObjectSchema<LoginFormValues> {
  return yup.object({
    email: yup
      .string()
      .trim()
      .required(t("emailRequired"))
      .email(t("emailInvalid")),
    password: yup
      .string()
      .required(t("passwordRequired"))
      .min(6, t("passwordMinLogin")),
  });
}


// دالة منفصلة للتحقق من الايميل فقط

export function createForgotPasswordEmailSchema(
  t: (key: string) => string = (key) => key,
) {
  return yup.object({
    email: yup
      .string()
      .trim()
      .required(t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
  });
}