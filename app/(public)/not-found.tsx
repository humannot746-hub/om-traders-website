import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for could not be found.",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
        <Compass size={36} />
      </div>
      <p className="mt-8 text-caption font-semibold uppercase tracking-widest text-accent">
        Error 404
      </p>
      <h1 className="mt-2 text-page-heading font-heading font-bold text-text-primary">
        Page Not Found
      </h1>
      <p className="mt-4 text-body text-text-secondary">
        The page you&apos;re looking for may have been moved or no longer exists. Let&apos;s get
        you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button href="/">Back to Home</Button>
        <Button href="/products" variant="secondary">
          Browse Products
        </Button>
      </div>
    </section>
  );
}
