export interface ConfirmEmailRequest {
  email: string;
  token: string;
}

export interface ResendConfirmationRequest {
  email: string;
}
export type OtpFieldProps = {
  value: string;
  onChange: (value: string) => void;
  label: string;
  length?: number;
  disabled?: boolean;
};
export type ResendCodeProps = {
  seconds: number;
  onResend: () => void;
};


export type ApiResult =
  | { ok: true }
  | { ok: false; status: number; message: string };

export type StepperProps = {
  current: number;
  total?: number;
};

export interface OtpFormValues {
  code: string[];
}
export interface ConfirmEmailResponse {
  success: boolean;
  message: string;
}