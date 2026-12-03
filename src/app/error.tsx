"use client";

import { useEffect } from "react";

/** If something throws while rendering a page, show this instead of a dead white screen. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-2xl font-bold tracking-tight">Something went wrong</h1>
      <p className="text-muted-foreground">The page hit an unexpected error. Trying again usually fixes it.</p>
      <button type="button" onClick={reset} className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">
        Try again
      </button>
    </main>
  );
}
