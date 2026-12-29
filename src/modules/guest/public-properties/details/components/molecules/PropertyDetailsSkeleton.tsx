export function PropertyDetailsSkeleton() {
  return (
    <div className="mx-auto w-full max-w-(--container-width) space-y-6 px-4 py-8">
      <div className="mx-auto h-5 w-48 animate-pulse rounded bg-muted" />
      <div className="aspect-16/9 w-full animate-pulse rounded-2xl bg-muted md:aspect-21/9" />
      <div className="h-44 w-full animate-pulse rounded-xl bg-muted" />
      <div className="mx-auto flex w-fit gap-3">
        <div className="h-9 w-24 animate-pulse rounded-md bg-muted" />
        <div className="h-9 w-24 animate-pulse rounded-md bg-muted" />
        <div className="h-9 w-24 animate-pulse rounded-md bg-muted" />
        <div className="h-9 w-24 animate-pulse rounded-md bg-muted" />
      </div>
      <div className="h-40 w-full animate-pulse rounded-xl bg-muted" />
    </div>
  );
}
