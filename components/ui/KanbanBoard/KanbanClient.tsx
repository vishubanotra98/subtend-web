"use client";

import { DragDropProvider } from "@dnd-kit/react";
import { useRouter } from "next/navigation";
import KanbanDroppable from "@/components/ui/KanbanBoard/KanbanDroppable";
import DraggableCard from "@/components/ui/KanbanBoard/DraggableCard";
import { useState } from "react";

const KanbanClient = ({ data, handleDragOver }: any) => {
  const router = useRouter();

  const {
    projectId,
    workspaceMembers,
    workspaceStatus,
    setIssues,
    issues,
    team,
    workspaceId,
    teamId,
    loading,
  } = data;

  const issuesByStatus = issues.reduce((acc: any, issue: any) => {
    if (!acc[issue.statusId]) {
      acc[issue.statusId] = [];
    }

    acc[issue.statusId].push(issue);

    return acc;
  }, {});

  return (
    <DragDropProvider onDragEnd={handleDragOver}>
      <section className="h-full overflow-hidden">
        <div className="h-full">
          <div className="kanban-scroll flex h-full items-start gap-6 overflow-x-auto overflow-y-hidden pb-4">
            {workspaceStatus?.map((status: any) => (
              <KanbanDroppable
                key={status.id}
                id={status.id}
                projectId={projectId}
                status={status}
                statusList={workspaceStatus}
                workspaceMembers={workspaceMembers}
                setIssues={setIssues}
              >
                {(isDropTarget) =>
                  !issuesByStatus[status.id] && loading ? (
                    <div className="space-y-3 pt-2" aria-hidden="true">
                      {[0, 1, 2].map((item) => (
                        <div
                          key={item}
                          className="animate-pulse rounded-xl border border-default bg-card p-4"
                        >
                          <div className="mb-3 flex items-center justify-between">
                            <div className="h-3 w-16 rounded bg-secondary" />
                            <div className="size-6 rounded-full bg-secondary" />
                          </div>
                          <div className="h-4 w-4/5 rounded bg-secondary" />
                          <div className="mt-2 h-4 w-2/3 rounded bg-secondary" />
                          <div className="mt-4 flex gap-2">
                            <div className="h-6 w-16 rounded-md bg-secondary" />
                            <div className="h-6 w-20 rounded-md bg-secondary" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : !issuesByStatus[status.id] ? (
                    <div className="mt-5 flex h-[134.5px] min-h-[72px] w-full items-center justify-center rounded-xl border-2 border-dashed border-default bg-card px-4 transition-colors">
                      <span className="text-[12px] font-medium text-secondary/55">
                        {isDropTarget
                          ? "Release to move issue"
                          : "No issues yet"}
                      </span>
                    </div>
                  ) : (
                    (issuesByStatus[status.id] ?? []).map((issue: any) => {
                      const member = workspaceMembers?.find(
                        (mem: any) => mem.user?.id === issue.assigneeId,
                      );

                      const user = member?.user;

                      const userName =
                        user?.name ??
                        `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim();

                      return (
                        <div
                          key={issue.id}
                          role="button"
                          tabIndex={0}
                          aria-label={`Open issue ${issue.ticket_num ?? ""}: ${issue.title}`}
                          className="w-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                          onClick={() =>
                            router.push(
                              `/${workspaceId}/team/${teamId}/project/${projectId}/issue/${issue.id}`,
                            )
                          }
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              router.push(
                                `/${workspaceId}/team/${teamId}/project/${projectId}/issue/${issue.id}`,
                              );
                            }
                          }}
                        >
                          <DraggableCard
                            issueData={{
                              issue,
                              name: userName,
                              team,
                            }}
                          />
                        </div>
                      );
                    })
                  )
                }
              </KanbanDroppable>
            ))}
          </div>
        </div>
      </section>
    </DragDropProvider>
  );
};

export default KanbanClient;
