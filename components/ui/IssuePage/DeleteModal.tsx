"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import toast from "react-hot-toast";
import { Spinner } from "../Spinner/spinner";
import { useParams, useRouter } from "next/navigation";
import { useAppDispatch } from "@/Store/hooks";
import {
  deleteIssueAction,
  fetchWorkspaceStatusAction,
} from "@/Store/actions/workspace.action";
import { SuccessToast } from "../Toast/SuccessToast";
import { ErrorToast } from "../Toast/ErrorToast";
import { Button } from "@/components/ui/button";

interface ModalTypes {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export function DeleteModal({ open, setOpen }: ModalTypes) {
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();

  const { workspaceId, teamId, projectId, issueId } = useParams();
  const router = useRouter();

  const handleDeleteIssue = async () => {
    setLoading(true);
    try {
      const payload = { workspaceId, issueId, projectId, teamId };
      const res = await dispatch(deleteIssueAction(payload)).unwrap();
      await dispatch(fetchWorkspaceStatusAction({ projectId, workspaceId }));

      if (res?.success) {
        toast.custom((t) => (
          <SuccessToast t={t} title="Success" description={res.message} />
        ));
        setOpen(false);
        router.push(`/${workspaceId}/team/${teamId}/project/${projectId}`);
      }
    } catch (error: any) {
      toast.custom((t) => (
        <ErrorToast
          t={t}
          title="Error"
          description={error?.message || "Error deleting issue."}
        />
      ));
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[420px]">
        <DialogHeader className="pr-8">
          <DialogTitle>
            Delete Issue
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this issue? It will be removed from
            the project board.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-end gap-2 border-t border-default pt-4">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setOpen(false)}
            disabled={loading}
          >
            Cancel
          </Button>

          <Button
            type="button"
            size="sm"
            variant="delete"
            onClick={handleDeleteIssue}
            disabled={loading}
          >
            {loading && <Spinner color="#ffffff" />}
            {loading ? "Deleting…" : "Delete issue"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
