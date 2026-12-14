"use client";

import Link from "next/link";
import { useEffect } from "react";

// Boundary for a failed render inside the app tree.
// It shows the digest, never `error.message`: a server message can carry a
// stack or a query, and this screen is read by the user, not the developer.
export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Render failed", { digest: error.digest, name: error.name });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Markcode</p>
        <h1 className="mt-3 text-2xl font-bold">This screen could not load</h1>
        <p className="mt-4 text-muted-foreground">
          Something went wrong while displaying this page. Your data is safe — only this screen
          needs to be reloaded.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted"
          >
            Home
          </Link>
        </div>
        {error.digest ? (
          <p className="mt-6 text-xs text-muted-foreground">
            Reference: <span className="font-mono">{error.digest}</span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
