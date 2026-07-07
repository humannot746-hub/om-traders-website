"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({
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
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-danger/10 text-danger">
        <TriangleAlert size={36} />
      </div>
      <p className="mt-8 text-caption font-semibold uppercase tracking-widest text-danger">
        Something Went Wrong
      </p>
      <h1 className="mt-2 text-page-heading font-heading font-bold text-text-primary">
        We Hit a Snag
      </h1>
      <p className="mt-4 text-body text-text-secondary">
        An unexpected error occurred while loading this page. Please try again, or head back to
        the homepage.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button onClick={reset}>Try Again</Button>
        <Button href="/" variant="secondary">
          Back to Home
        </Button>
      </div>
    </section>
  );
}
