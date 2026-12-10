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
import {
  dashboardAttentionAction,
  dashboardCountAction,
} from "@/Store/actions/dashboard.action";

export default function Dashboard({ workspaceId }: { workspaceId: string }) {
  const dispatch = useAppDispatch();
  const [dashboardLoad, setdashboardLoad] = useState(true);
  const [attentionList, setAttentionList] = useState<any[] | null>(null);
  const [statusCount, setStatusCount] = useState<any[] | null>(null);
  const [countData, setCountData] = useState<Record<string, number> | null>(null);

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
      try {
        const [countRes, attentionRes] = await Promise.all([
          dispatch(dashboardCountAction(workspaceId)).unwrap(),
          dispatch(dashboardAttentionAction(workspaceId)).unwrap(),
          dispatch(fetchIssuesAction(workspaceId)),
          dispatch(fetchWorkspaceStatusAction({ workspaceId })),
          dispatch(fetchWorkspaceMambersAction(workspaceId)),
          dispatch(fetchActivitiesAction(workspaceId)),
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
          setAttentionList([]);
          setStatusCount([]);
          setCountData({ memberCount: 0, projectCount: 0, teamCount: 0 });
        }
      } finally {
        if (active) setdashboardLoad(false);
      }
    };
    init();
    return () => { active = false; };
  }, [dispatch, workspaceId]);

  useEffect(() => {
    if (selectedWorkspace) return;

    dispatch(fetchWorkspaceAction());
  }, [dispatch, selectedWorkspace, workspaceId]);

  if (dashboardLoad) {
    return <DashboardLoading />;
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
