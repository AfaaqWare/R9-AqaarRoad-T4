// Page ForgetPassword Types
export type ForgetPasswordStep = 1 | 2 | 3;

export interface ForgetPasswordStepItem {
    id:number
    step: ForgetPasswordStep;
    labelKey: "steps.step1" | "steps.step2" | "steps.step3";
}
export interface ForgetPasswordRequest {
    email: string
}
export interface ForgetPasswordResponse {
    message: string
}
export interface ForgotPasswordEmailFormProps {
  redirectTo?: string;
}

export interface ForgotPasswordFormValues {
  email: string;
}