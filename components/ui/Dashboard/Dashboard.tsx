"use client";

import { useAppDispatch, useAppSelector } from "@/Store/hooks";
import { useEffect, useState } from "react";
import {
  fetchActivitiesAction,
  fetchIssuesAction,
  fetchWorkspaceAction,
  fetchWorkspaceMambersAction,
  fetchWorkspaceStatusAction,
} from "@/Store/actions/workspace.action";
import MemberDashboard from "./Memberdashboard";
import DashboardLoading from "./DashboardLoading";
import { WorkspaceListData } from "@/types/types";
import AdminDashboard from "./AdminDashboard";
import { useWebSocket } from "@/components/Provider/WebSocketProvider";
import { Button } from "@/components/ui/button";
import {
  dashboardAttentionAction,
  dashboardCountAction,
} from "@/Store/actions/dashboard.action";

export default function Dashboard({ workspaceId }: { workspaceId: string }) {
  const dispatch = useAppDispatch();
  const { subscribe } = useWebSocket();
  const [dashboardLoad, setdashboardLoad] = useState(true);
  const [attentionList, setAttentionList] = useState<any[] | null>(null);
  const [statusCount, setStatusCount] = useState<any[] | null>(null);
  const [countData, setCountData] = useState<Record<string, number> | null>(null);
  const [dashboardError, setDashboardError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const {
    workspaceData: {
      workspaceData,
      workspaceMembers,
      workspaceActivities,
      workspaceStatus,
      issuesData,
      teamsData,
      teamsWorkspaceId,
    },
    userData,
  } = useAppSelector((store: any) => store);

  const workspaceListData = workspaceData as WorkspaceListData | null;
  const workspaceList = workspaceListData?.workspaces ?? [];

  const selectedWorkspace = workspaceList?.find(
    (ws) => ws?.workspace?.id === workspaceId,
  )?.workspace;

  useEffect(() => {
    let active = true;
    const init = async () => {
      setdashboardLoad(true);
      setAttentionList(null);
      setStatusCount(null);
      setCountData(null);
      setDashboardError(false);
      try {
        const [countRes, attentionRes] = await Promise.all([
          dispatch(dashboardCountAction(workspaceId)).unwrap(),
          dispatch(dashboardAttentionAction(workspaceId)).unwrap(),
          dispatch(fetchIssuesAction(workspaceId)).unwrap(),
          dispatch(fetchWorkspaceStatusAction({ workspaceId })).unwrap(),
          dispatch(fetchWorkspaceMambersAction(workspaceId)).unwrap(),
          dispatch(fetchActivitiesAction(workspaceId)).unwrap(),
        ]);
        if (!active) return;
        const countsData = countRes?.data;
        setCountData({
          memberCount: countsData?.memberCount,
          projectCount: countsData?.projectCount,
          teamCount: countsData?.teamCount,
        });
        setAttentionList(attentionRes?.data?.attentionIssues ?? []);
        setStatusCount(countsData?.statusCount ?? []);
      } catch (error) {
        console.error("Failed to load dashboard", error);
        if (active) {
          setAttentionList(null);
          setStatusCount(null);
          setCountData(null);
          setDashboardError(true);
        }
      } finally {
        if (active) setdashboardLoad(false);
      }
    };
    init();
    return () => { active = false; };
  }, [dispatch, workspaceId, retryCount]);

  useEffect(() => {
    if (selectedWorkspace) return;

    dispatch(fetchWorkspaceAction());
  }, [dispatch, selectedWorkspace, workspaceId]);

  useEffect(() => {
    let active = true;
    const refreshIssueData = async () => {
      try {
        const [countRes, attentionRes] = await Promise.all([
          dispatch(dashboardCountAction(workspaceId)).unwrap(),
          dispatch(dashboardAttentionAction(workspaceId)).unwrap(),
          dispatch(fetchIssuesAction(workspaceId)).unwrap(),
        ]);
        if (!active) return;
        const countsData = countRes?.data;
        setCountData({
          memberCount: countsData?.memberCount,
          projectCount: countsData?.projectCount,
          teamCount: countsData?.teamCount,
        });
        setAttentionList(attentionRes?.data?.attentionIssues ?? []);
        setStatusCount(countsData?.statusCount ?? []);
      } catch (error) {
        console.error("Failed to refresh dashboard issue data:", error);
      }
    };
    const unsubscribers = [
      subscribe("ISSUE_CREATED", refreshIssueData),
      subscribe("ISSUE_UPDATED", refreshIssueData),
      subscribe("ISSUE_DELETED", refreshIssueData),
      subscribe("ISSUE_MOVED", refreshIssueData),
    ];
    return () => {
      active = false;
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [dispatch, workspaceId, subscribe]);

  if (dashboardLoad) {
    return <DashboardLoading />;
  }

  if (dashboardError) {
    return (
      <section
        role="alert"
        className="flex min-h-[320px] flex-col items-center justify-center rounded-card border border-default bg-card px-6 text-center shadow-card"
      >
        <h1 className="text-lg font-semibold text-primary">
          Dashboard didn’t load
        </h1>
        <p className="mt-2 max-w-md text-sm leading-6 text-secondary">
          We couldn’t load the workspace overview. Check your connection and
          try again.
        </p>
        <Button
          type="button"
          size="sm"
          className="mt-5"
          onClick={() => setRetryCount((count) => count + 1)}
        >
          Try again
        </Button>
      </section>
    );
  }

  const isAdmin = workspaceListData?.adminList?.includes(workspaceId) ?? false;

  if (isAdmin) {
    return (
      <AdminDashboard
        selectedWorkspace={selectedWorkspace}
        attentionListData={attentionList}
        statusCountList={statusCount}
        userData={userData}
        countData={countData}
        workspaceActivities={workspaceActivities}
      />
    );
  } else
    return (
      <MemberDashboard
        selectedWorkspace={selectedWorkspace}
        userData={userData}
        isAdmin={isAdmin}
        attentionListData={attentionList}
      />
    );
}
