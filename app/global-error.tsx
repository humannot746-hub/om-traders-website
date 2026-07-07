"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-background-dark px-4 text-center text-white">
        <div>
          <h1 className="text-page-heading font-bold">Something Went Wrong</h1>
          <p className="mt-4 text-white/70">
            A critical error occurred. Please refresh the page or try again shortly.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 rounded-button bg-white px-6 py-3 text-sm font-medium text-background-dark"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
