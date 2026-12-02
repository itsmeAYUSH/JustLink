/** A grey block that pulses; the building piece of the loading screens. */
function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-subtle ${className}`} />;
}

function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface" aria-hidden="true">
      <div className="aspect-[16/9] animate-pulse bg-subtle" />
      <div className="space-y-2.5 p-4">
        <Bar className="h-3 w-1/3" />
        <Bar className="h-4 w-4/5" />
        <Bar className="h-3 w-full" />
        <Bar className="h-3 w-2/3" />
      </div>
    </div>
  );
}

/**
 * What the library shows while another page, view or filter loads: the sidebar, header and a
 * grid of cards as grey blocks, in roughly the same places as the real thing.
 */
export function LibrarySkeleton() {
  return (
    <div className="flex min-h-dvh" role="status" aria-label="Loading your links">
      <aside className="hidden w-64 shrink-0 flex-col gap-3 border-r border-line bg-surface p-4 lg:flex">
        <Bar className="mb-3 h-7 w-28" />
        {Array.from({ length: 5 }, (_, index) => (
          <Bar key={index} className="h-8 w-full" />
        ))}
        <Bar className="mt-4 h-3 w-16" />
        {Array.from({ length: 4 }, (_, index) => (
          <Bar key={index} className="h-7 w-5/6" />
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Bar className="h-6 w-32" />
          <div className="flex-1" />
          <Bar className="h-9 w-40 sm:w-60" />
        </div>
        <main className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 pt-4 pb-8 sm:px-6 lg:px-8">
          <Bar className="h-10 w-full" />
          <div className="flex gap-2">
            <Bar className="h-9 flex-1" />
            <Bar className="h-9 w-24" />
            <Bar className="h-9 w-24" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
