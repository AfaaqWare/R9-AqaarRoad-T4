import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import type { SocialAuthSectionProps } from "@/modules/auth/types/auth.types";

function GoogleGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.31-2.04 3.02l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.48 0-.72-.06-1.41-.19-2.08H12z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.75 0 5.06-.91 6.75-2.46l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22z"
      />
      <path
        fill="#4A90E2"
        d="M6.3 13.75A5.99 5.99 0 0 1 5.98 12c0-.61.11-1.2.32-1.75V7.61H2.89A10 10 0 0 0 2 12c0 1.61.39 3.14 1.09 4.39l3.21-2.64z"
      />
      <path
        fill="#FBBC05"
        d="M12 6.05c1.5 0 2.84.52 3.9 1.53l2.92-2.92C17.05 3.02 14.74 2 12 2A10 10 0 0 0 2.89 7.61l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2z"
      />
    </svg>
  );
}

function AppleGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4 shrink-0"
    >
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

export function SocialAuthSection({
  orLabel,
  googleLabel,
  appleLabel,
  hasAccountPrompt,
  loginLabel,
}: SocialAuthSectionProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 py-1">
        <span className="h-px flex-1 ds-bg-secondary" />
        <span className="text-xs font-bold ds-text-primary">{orLabel}</span>
        <span className="h-px flex-1 ds-bg-secondary" />
      </div>

      <div className="mx-auto flex w-full max-w-sm flex-col gap-3">
        <Button
          type="button"
          variant="ghost"
          className="h-11 w-full gap-2 rounded-lg ds-bg-form text-xs font-semibold ds-text-secondary-brand hover:ds-bg-primary-200 hover:ds-text-secondary-brand sm:text-sm"
        >
          <span>{googleLabel}</span>
          <GoogleGlyph />
        </Button>

        <Button
          type="button"
          variant="ghost"
          className="h-11 w-full gap-2 rounded-lg ds-bg-form text-xs font-semibold ds-text-primary hover:ds-bg-primary-200 hover:ds-text-primary sm:text-sm"
        >
          <span>{appleLabel}</span>
          <AppleGlyph />
        </Button>
      </div>

      <p className="pt-1 text-center text-sm font-bold">
        <span className="ds-text-primary-brand">{hasAccountPrompt}</span>{" "}
        <Link
          href="/login"
          className="ds-text-secondary-brand underline-offset-4 hover:underline"
        >
          {loginLabel}
        </Link>
      </p>
    </div>
  );
}
