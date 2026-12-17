export interface ApiErrorResponse {
  message?: string | string[];
  error?: string;
  code?: string;
  statusCode?: number;
}

/** ASP.NET Core ProblemDetails / ValidationProblemDetails error payload. */
export interface AspNetProblemDetails {
  type?: string | null;
  title?: string | null;
  status?: number | string | null;
  detail?: string | null;
  instance?: string | null;
  errors?: Record<string, string[] | string>;
}

/** Structured result returned after parsing an API error for a form. */
export interface ParsedApiError<TField extends string = string> {
  fieldErrors: Partial<Record<TField, string>>;
  formMessage: string | null;
}
