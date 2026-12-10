"use client";

import {
  fetchDeletedProjectsAction,
  fetchDeletedTeamsAction,
  fetchProjectsAction,
  fetchWorkspaceMambersAction,
} from "@/Store/actions/workspace.action";
import { useAppDispatch, useAppSelector } from "@/Store/hooks";
import Link from "next/link";
import { usePathname, useParams, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import MembersTabContent from "./MemberSettings";
import TeamsProjectsTabContent from "./TeamsProjectsTabContent";
import DangerContentTab from "./DangerContentTab";
import SubtendLoader from "@/components/Loader/SubtendLoader";
import TrashContentTab from "./TrashContent";
import { IntegrationTab } from "./IntegrationsTab";
import { AppearanceTab } from "./AppearanceTab";

type OptionTypes =
  | "general"
  | "members"
  | "teamproject"
  | "trash"
  | "danger"
  | "integration"
  | "appearance";

const options: { label: string; value: OptionTypes }[] = [
  // { label: "General", value: "general" },
  { label: "Members", value: "members" },
  { label: "Teams & Projects", value: "teamproject" },
  { label: "Trash", value: "trash" },
  { label: "Integration", value: "integration" },
  { label: "Appearance", value: "appearance" },
  // { label: "Danger Zone", value: "danger" },
];

const WorkspaceSettings = () => {
  const dispatch = useAppDispatch();
  const params = useParams();
  const workspaceId = params?.workspaceId as string;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const github = Boolean(searchParams.get("github"));

  const {
    userData: { user },
    workspaceData: { workspaceMembers, teamsData, teamsWorkspaceId },
  } = useAppSelector((store: any) => store);

  const requestedTab = searchParams.get("tab") as OptionTypes | null;
  const option = options.some((tab) => tab.value === requestedTab)
    ? requestedTab!
    : github
      ? "integration"
      : "members";
  const [projects, setProjects] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [deletedProjects, setDeletedProjects] = useState<any | null>(null);
  const [deletedTeams, setDeletedTeams] = useState<any | null>(null);

  const fetchData = useCallback(async () => {
    const [projectsResult, deletedProjectsResult, deletedTeamsResult] =
      await Promise.allSettled([
        dispatch(fetchProjectsAction(workspaceId)).unwrap(),
        dispatch(fetchDeletedProjectsAction(workspaceId)).unwrap(),
        dispatch(fetchDeletedTeamsAction(workspaceId)).unwrap(),
      ]);

    setProjects(
      projectsResult.status === "fulfilled"
        ? projectsResult.value?.data?.projects ?? []
        : [],
    );
    setDeletedProjects(
      deletedProjectsResult.status === "fulfilled"
        ? deletedProjectsResult.value?.data?.projects ?? []
        : [],
    );
    setDeletedTeams(
      deletedTeamsResult.status === "fulfilled"
        ? deletedTeamsResult.value?.data?.teams ?? []
        : [],
    );
  }, [dispatch, workspaceId]);

  useEffect(() => {
    if (!workspaceId) return;

    const init = async () => {
      setLoading(true);
      try {
        await Promise.all([
          fetchData(),
          dispatch(fetchWorkspaceMambersAction(workspaceId)),
        ]);
      } catch (err: any) {
        console.error("Failed to load workspace settings", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [dispatch, fetchData, workspaceId]);

  if (loading) {
    return (
      <div className="w-full h-[90vh] flex justify-center items-center">
        <SubtendLoader />
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden bg-background text-primary lg:h-[100dvh] lg:min-h-0 lg:flex-row">
      <aside className="w-full shrink-0 border-b border-border bg-card lg:h-full lg:w-56 lg:border-b-0 lg:border-r">
        <div className="px-4 py-4 lg:px-3 lg:py-6">
          <div className="mb-3 px-1 lg:mb-6 lg:px-3">
            <h2 className="text-sm font-semibold text-primary">
              Workspace settings
            </h2>

            <p className="mt-1 text-xs leading-5 text-secondary">
              Manage your workspace
            </p>
          </div>

          <nav
            aria-label="Workspace settings"
            className="flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0"
          >
            {options.map((tab) => {
              const isActive = option === tab.value;
              const tabParams = new URLSearchParams(searchParams.toString());
              tabParams.set("tab", tab.value);
              tabParams.delete("github");

              return (
                <Link
                  key={tab.value}
                  href={`${pathname}?${tabParams.toString()}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex shrink-0 items-center whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors duration-150 lg:w-full ${
                    isActive
                      ? "bg-accent/80 text-primary"
                      : "text-secondary hover:bg-accent hover:text-primary"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
        <div className="w-full px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
          <div className="w-full">
            {option === "general" && (
              <div className="text-sm text-secondary">
                General Settings Content
              </div>
            )}

            {option === "members" && (
              <MembersTabContent
                workspaceMembers={workspaceMembers}
                currentUser={user?.id}
              />
            )}

            {option === "teamproject" && (
              <TeamsProjectsTabContent
                projects={projects}
                setProjects={setProjects}
                teams={teamsData}
                fetchData={fetchData}
              />
            )}

            {option === "trash" && (
              <TrashContentTab
                deletedProjects={deletedProjects}
                deletedTeams={deletedTeams}
                projectList={projects}
                fetchData={fetchData}
              />
            )}
            {option === "danger" && <DangerContentTab />}
            {option === "integration" && <IntegrationTab />}
            {option === "appearance" && <AppearanceTab />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default WorkspaceSettings;
