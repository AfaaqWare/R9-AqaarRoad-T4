export function AuthLoadingScreen() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="ds-bg-primary-300 flex min-h-screen w-full flex-col items-center justify-center px-4"
    >
      <span
        aria-hidden="true"
        className="ds-border-muted border-t-secondary size-10 animate-spin rounded-full border-4"
      />
    </div>
  );
}
