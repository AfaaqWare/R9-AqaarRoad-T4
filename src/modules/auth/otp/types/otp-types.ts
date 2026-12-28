import type { UseFormRegister } from "react-hook-form";

export interface ConfirmEmailRequest {
  email: string;
  token: string;
}

export interface ResendConfirmationRequest {
  email: string;
}

export type OtpFieldProps = {
  register: UseFormRegister<OtpFormValues>;
  length?: number;
};

export type ResendCodeProps = {
  seconds: number;
  onResend: () => void;
};

export type StepperProps = {
  current: number;
  total?: number;
};

export interface OtpFormValues {
  code: string[];
}
