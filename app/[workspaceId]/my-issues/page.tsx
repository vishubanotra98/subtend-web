"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Clock3 } from "lucide-react";
import SubtendLoader from "@/components/Loader/SubtendLoader";
import { getMyIssuesAction } from "@/Store/actions/workspace.action";
import { useAppDispatch } from "@/Store/hooks";
import { MemberIssue } from "@/types/types";
import { useWebSocket } from "@/components/Provider/WebSocketProvider";

const filters = [
  { label: "All", value: "ALL" },
  { label: "Open", value: "OPEN" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "In Review", value: "IN_REVIEW" },
  { label: "Completed", value: "COMPLETED" },
  { label: "Urgent", value: "URGENT" },
  { label: "Normal", value: "NORMAL" },
] as const;

export default function MyIssuesPage() {
  const dispatch = useAppDispatch();
  const { subscribe } = useWebSocket();
  const router = useRouter();
  const params = useParams<{ workspaceId: string }>();
  const searchParams = useSearchParams();
  const workspaceId = params.workspaceId;
  const activeFilter = searchParams.get("filter")?.toUpperCase() ?? "ALL";

  const [issues, setIssues] = useState<MemberIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!workspaceId) return;
    let active = true;

    const loadIssues = async () => {
      setLoading(true);
      setLoadError(false);
      try {
        const response = await dispatch(getMyIssuesAction(workspaceId)).unwrap();
        if (active) setIssues(response?.data?.issues ?? []);
      } catch (error) {
        console.error("Failed to fetch member issues:", error);
        if (active) {
          setIssues([]);
          setLoadError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadIssues();
    return () => {
      active = false;
    };
  }, [dispatch, workspaceId]);

  useEffect(() => {
    if (!workspaceId) return;
    const refresh = () => {
      void dispatch(getMyIssuesAction(workspaceId))
        .unwrap()
        .then((response) => setIssues(response?.data?.issues ?? []))
        .catch((error) => console.error("Failed to refresh member issues:", error));
    };
    const unsubscribers = [
      subscribe("ISSUE_CREATED", refresh),
      subscribe("ISSUE_UPDATED", refresh),
      subscribe("ISSUE_DELETED", refresh),
      subscribe("ISSUE_MOVED", refresh),
    ];
    return () => unsubscribers.forEach((unsubscribe) => unsubscribe());
  }, [dispatch, workspaceId, subscribe]);

  const filteredIssues = useMemo(() => {
    switch (activeFilter) {
      case "OPEN":
        return issues.filter(
          (issue) => !issue.status?.isCompleted && !issue.status?.isCancelled,
        );
      case "IN_PROGRESS":
        return issues.filter((issue) => issue.status?.isInProgress);
      case "IN_REVIEW":
        return issues.filter((issue) => issue.status?.isInReview);
      case "COMPLETED":
        return issues.filter((issue) => issue.status?.isCompleted);
      case "URGENT":
        return issues.filter(
          (issue) => issue.priority === "URGENT" || issue.priority === "HIGH",
        );
      case "NORMAL":
        return issues.filter(
          (issue) => issue.priority !== "URGENT" && issue.priority !== "HIGH",
        );
      default:
        return issues;
    }
  }, [activeFilter, issues]);

  const openIssue = (issue: MemberIssue) => {
    const teamId = issue.project?.team?.id;
    const projectId = issue.project?.id;
    if (!workspaceId || !teamId || !projectId) return;
    router.push(
      `/${workspaceId}/team/${teamId}/project/${projectId}/issue/${issue.id}?from=my-issues`,
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-[84vh] items-center justify-center">
        <SubtendLoader />
      </div>
    );
  }

  return (
    <main className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-primary">
          My Issues
        </h1>
        <p className="mt-1 text-sm text-secondary">
          Issues assigned to you in this workspace.
        </p>
      </header>

      <nav className="flex flex-wrap gap-2" aria-label="Filter my issues">
        {filters.map((filter) => {
          const selected = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                const query = filter.value === "ALL" ? "" : `?filter=${filter.value}`;
                router.replace(`/${workspaceId}/my-issues${query}`, { scroll: false });
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${selected ? "border-brand/30 bg-brand/10 text-brand" : "border-default bg-card text-secondary hover:text-primary"}`}
            >
              {filter.label}
            </button>
          );
        })}
      </nav>

      <section className="overflow-hidden rounded-card border border-default bg-card shadow-card">
        {loadError ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-medium text-primary">Could not load your issues</p>
            <p className="mt-1 text-xs text-secondary">Try refreshing the page.</p>
          </div>
        ) : filteredIssues.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <CheckCircle2 size={20} className="mx-auto text-secondary" />
            <p className="mt-3 text-sm font-medium text-primary">No issues found</p>
            <p className="mt-1 text-xs text-secondary">
              {activeFilter === "ALL"
                ? "Issues assigned to you will appear here."
                : "There are no assigned issues in this filter."}
            </p>
          </div>
        ) : (
          filteredIssues.map((issue, index) => (
            <button
              key={issue.id}
              type="button"
              onClick={() => openIssue(issue)}
              className={`group flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/40 ${index < filteredIssues.length - 1 ? "border-b border-default" : ""}`}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-primary group-hover:text-brand">
                  {issue.title}
                </p>
                <p className="mt-1 truncate text-xs text-secondary">
                  {issue.ticket_num ? `${issue.ticket_num} · ` : ""}
                  {issue.project?.team?.name} · {issue.project?.name}
                </p>
              </div>
              <span
                className="hidden shrink-0 rounded-md border px-2 py-1 text-xs sm:inline-flex"
                style={
                  issue.status?.color
                    ? {
                        color: issue.status.color,
                        borderColor: issue.status.color,
                        backgroundColor: `color-mix(in srgb, ${issue.status.color} 12%, transparent)`,
                      }
                    : undefined
                }
              >
                {issue.status?.name ?? "No status"}
              </span>
              <span className="hidden shrink-0 text-xs font-medium text-secondary md:block">
                {issue.priority ?? "LOW"}
              </span>
              {issue.targetDate && (
                <span className="hidden shrink-0 items-center gap-1.5 text-xs text-secondary lg:flex">
                  <Clock3 size={13} />
                  {new Date(issue.targetDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              )}
              <ArrowUpRight className="size-[15px] shrink-0 text-brand transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ))
        )}
      </section>
    </main>
  );
}
