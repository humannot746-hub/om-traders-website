"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { TestimonialActionState } from "@/app/admin/(dashboard)/testimonials/actions";

type TestimonialFormProps = {
  action: (state: TestimonialActionState, formData: FormData) => Promise<TestimonialActionState>;
  defaultValues?: {
    customer_name: string;
    city: string | null;
    review: string;
    rating: number;
    photo_url: string | null;
    status: string;
  };
  submitLabel: string;
};

const initialState: TestimonialActionState = { success: false, message: "" };

export function TestimonialForm({ action, defaultValues, submitLabel }: TestimonialFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.success) {
      router.push("/admin/testimonials");
      router.refresh();
    }
  }, [state.success, router]);

  return (
    <form action={formAction} className="space-y-5">
      {state.message && !state.success && (
        <div className="rounded-input border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="customer_name"
            className="mb-1.5 block text-sm font-medium text-text-primary"
          >
            Customer Name
          </label>
          <input
            id="customer_name"
            name="customer_name"
            type="text"
            defaultValue={defaultValues?.customer_name}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
          {state.errors?.customer_name && (
            <p className="mt-1.5 text-xs text-danger">{state.errors.customer_name[0]}</p>
          )}
        </div>
        <div>
          <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-text-primary">
            City
          </label>
          <input
            id="city"
            name="city"
            type="text"
            defaultValue={defaultValues?.city ?? ""}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <div>
        <label htmlFor="review" className="mb-1.5 block text-sm font-medium text-text-primary">
          Review
        </label>
        <textarea
          id="review"
          name="review"
          rows={4}
          defaultValue={defaultValues?.review}
          className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.review && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.review[0]}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="rating" className="mb-1.5 block text-sm font-medium text-text-primary">
            Rating
          </label>
          <select
            id="rating"
            name="rating"
            defaultValue={defaultValues?.rating ?? 5}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} Star{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="mb-1.5 block text-sm font-medium text-text-primary">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={defaultValues?.status ?? "Pending"}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          >
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="photo_url" className="mb-1.5 block text-sm font-medium text-text-primary">
          Photo URL (Optional)
        </label>
        <input
          id="photo_url"
          name="photo_url"
          type="text"
          defaultValue={defaultValues?.photo_url ?? ""}
          placeholder="https://..."
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.photo_url && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.photo_url[0]}</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push("/admin/testimonials")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
