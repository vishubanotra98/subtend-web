import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div
      className="min-h-[calc(100vh-5rem)] space-y-10 pb-10"
      role="status"
      aria-label="Loading dashboard"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <Skeleton className="h-8 w-64 bg-brand/8" />
          <Skeleton className="h-4 w-80 max-w-full bg-brand/8" />
        </div>
        <Skeleton className="h-10 w-36 rounded-card bg-brand/8" />
      </div>

      <section className="space-y-4">
        <Skeleton className="h-5 w-28 bg-brand/8" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-card border border-default bg-card p-5 shadow-card"
            >
              <Skeleton className="size-8 rounded-lg bg-brand/8" />
              <Skeleton className="mt-5 h-7 w-16 bg-brand/8" />
              <Skeleton className="mt-2 h-4 w-24 bg-brand/8" />
              <Skeleton className="mt-2 h-3 w-36 max-w-full bg-brand/8" />
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        {[0, 1].map((panel) => (
          <div key={panel} className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-5 w-36 bg-brand/8" />
              <Skeleton className="h-3 w-56 max-w-full bg-brand/8" />
            </div>
            <div className="h-[360px] overflow-hidden rounded-card border border-default bg-card p-5 shadow-card">
              <div className="space-y-4">
                {[0, 1, 2, 3, 4].map((row) => (
                  <div key={row} className="flex items-center gap-3 py-2">
                    <Skeleton className="size-7 shrink-0 rounded-lg bg-brand/8" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <Skeleton className="h-3 w-4/5 bg-brand/8" />
                      <Skeleton className="h-3 w-2/5 bg-brand/8" />
                    </div>
                    <Skeleton className="h-4 w-12 shrink-0 bg-brand/8" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-5 w-36 bg-brand/8" />
          <Skeleton className="h-3 w-60 max-w-full bg-brand/8" />
        </div>
        <div className="h-[340px] rounded-card border border-default bg-card p-5 shadow-card">
          <div className="flex h-full items-end gap-4 border-b border-default px-2 pb-2">
            {[38, 58, 44, 76, 52, 68, 48].map((height, index) => (
              <Skeleton
                key={index}
                className="flex-1 rounded-t-md bg-brand/8"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-5 w-36 bg-brand/8" />
          <Skeleton className="h-3 w-60 max-w-full bg-brand/8" />
        </div>
        <div className="overflow-hidden rounded-card border border-default bg-card p-4 shadow-card">
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="flex min-h-[68px] items-center gap-3.5 border-b border-default/70 px-1 last:border-0"
            >
              <Skeleton className="size-8 shrink-0 rounded-lg bg-brand/8" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-3 w-3/5 bg-brand/8" />
                <Skeleton className="h-3 w-2/5 bg-brand/8" />
              </div>
              <Skeleton className="h-3 w-14 shrink-0 bg-brand/8" />
            </div>
          ))}
        </div>
      </section>
      <span className="sr-only">Loading dashboard content</span>
    </div>
  );
}
