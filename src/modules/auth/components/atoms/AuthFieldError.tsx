"use client";

export function AuthFieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-destructive text-start text-xs font-medium">
      {message}
    </p>
  );
}
