"use client";

import { ErrorToast } from "@/components/ui/Toast/ErrorToast";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";

const ERROR_MESSAGES: Record<string, string> = {
  cancelled: "Google sign-in was cancelled.",
  account_unavailable: "We couldn't load your account. Please try again.",
  invalid_state: "Google sign-in could not be verified. Please try again.",
  missing_code: "Google did not return an authorization code.",
  not_configured: "Google sign-in is not configured.",
  token_exchange_failed: "Google sign-in failed. Please try again.",
  verified_email_required: "Use a Google account with a verified email address.",
};

export function GoogleOAuthFeedback() {
  const params = useSearchParams();
  const router = useRouter();
  const shown = useRef(false);
  const errorCode = params.get("google_error");

  useEffect(() => {
    if (!errorCode || shown.current) return;
    shown.current = true;

    toast.custom((t) => (
      <ErrorToast
        t={t}
        title="Google sign-in failed"
        description={
          ERROR_MESSAGES[errorCode] || "Please try signing in with Google again."
        }
      />
    ));
    router.replace("/sign-in");
  }, [errorCode, router]);

  return null;
}
