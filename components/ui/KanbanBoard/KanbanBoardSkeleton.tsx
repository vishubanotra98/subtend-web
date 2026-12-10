import { Skeleton } from "@/components/ui/skeleton";

const columnCards = [
  ["w-4/5", "w-3/5", "w-5/6"],
  ["w-3/4", "w-4/5"],
  ["w-5/6", "w-2/3", "w-3/4"],
];

export default function KanbanBoardSkeleton() {
  return (
    <div className="flex h-full min-h-[520px] flex-col bg-background">
      <header className="border-b border-default">
        <div className="flex flex-col gap-6 px-8 pb-5 pt-6">
          <div className="space-y-2">
            <Skeleton className="h-7 w-56 bg-brand/8" />
            <Skeleton className="h-4 w-96 max-w-full bg-brand/8" />
          </div>
          <div className="flex justify-end gap-3">
            <Skeleton className="h-9 w-[350px] max-w-full rounded-lg bg-brand/8" />
            <Skeleton className="h-9 w-28 rounded-lg bg-brand/8" />
            <Skeleton className="h-9 w-28 rounded-lg bg-brand/8" />
          </div>
        </div>
      </header>

      <section className="min-h-0 flex-1 overflow-hidden px-8 py-6">
        <div className="kanban-scroll flex h-full items-start gap-6 overflow-x-auto overflow-y-hidden pb-4">
          {columnCards.map((cards, columnIndex) => (
            <div
              key={columnIndex}
              className="flex h-full w-[360px] shrink-0 flex-col"
            >
              <div className="mb-3 flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="size-4 rounded-full bg-brand/8" />
                  <Skeleton className="h-4 w-24 bg-brand/8" />
                </div>
                <Skeleton className="h-6 w-8 rounded-md bg-brand/8" />
              </div>

              <div className="flex-1 space-y-3 overflow-hidden rounded-xl border border-default/60 bg-secondary/15 p-3">
                <Skeleton className="h-9 w-full rounded-lg bg-brand/8" />
                {cards.map((titleWidth, cardIndex) => (
                  <div
                    key={cardIndex}
                    className="rounded-xl border border-default bg-card p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <Skeleton className="h-3 w-16 bg-brand/8" />
                      <Skeleton className="size-6 rounded-full bg-brand/8" />
                    </div>
                    <Skeleton className={`h-4 ${titleWidth} bg-brand/8`} />
                    <Skeleton className="mt-2 h-4 w-2/3 bg-brand/8" />
                    <div className="mt-4 flex gap-2">
                      <Skeleton className="h-6 w-16 rounded-md bg-brand/8" />
                      <Skeleton className="h-6 w-20 rounded-md bg-brand/8" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <span className="sr-only" role="status">Loading project board</span>
    </div>
  );
}
