"use client";

import { useState } from "react";
import ActionRequiredItem from "./ActionRequiredItem";

export default function ActionRequiredSection({ attentionListData }: any) {
  const [showAll, setShowAll] = useState(false);
  const issues = attentionListData ?? [];
  return (
    <section className="flex h-full flex-col gap-4">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-base font-semibold text-primary">
            Action Required
          </h2>

          <p className="mt-1 text-sm text-secondary">
            Issues that may need your attention.
          </p>
        </div>

        {issues.length > 5 && (
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="
              text-xs
              font-medium
              text-secondary
              transition-normal
              hover:text-brand
            "
          >
            {showAll ? "Show less" : `View all (${issues.length})`}
          </button>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-hidden rounded-card border border-default bg-card shadow-card">
        {issues.length === 0 ? (
          <div className="flex h-full min-h-[240px] items-center justify-center px-6">
            <div className="text-center">
              <div className="mx-auto flex size-9 items-center justify-center rounded-lg bg-secondary">
                <span className="text-sm text-secondary">✓</span>
              </div>

              <h3 className="mt-3 text-sm font-medium text-primary">
                Everything looks good
              </h3>

              <p className="mt-1.5 text-xs text-secondary">
                No issues require your attention right now.
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full overflow-y-auto">
            {issues.slice(0, showAll ? undefined : 5).map((attIssue: any, idx: number) => (
              <ActionRequiredItem
                key={attIssue?.issue?.id}
                attentionIssueData={attIssue}
                isLast={idx === Math.min(issues.length, showAll ? issues.length : 5) - 1}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
