"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { CategoryActionState } from "@/app/admin/(dashboard)/categories/actions";

type CategoryFormProps = {
  action: (state: CategoryActionState, formData: FormData) => Promise<CategoryActionState>;
  defaultValues?: {
    name: string;
    description: string | null;
    display_order: number;
    status: boolean;
  };
  submitLabel: string;
};

const initialState: CategoryActionState = { success: false, message: "" };

export function CategoryForm({ action, defaultValues, submitLabel }: CategoryFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.success) {
      router.push("/admin/categories");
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

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-primary">
          Category Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={defaultValues?.name}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          placeholder="e.g. Tiles"
        />
        {state.errors?.name && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.name[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={defaultValues?.description ?? ""}
          className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          placeholder="Short description shown on the category page"
        />
      </div>

      <div>
        <label
          htmlFor="display_order"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          Display Order
        </label>
        <input
          id="display_order"
          name="display_order"
          type="number"
          min={0}
          defaultValue={defaultValues?.display_order ?? 0}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-text-primary">
        <input
          type="checkbox"
          name="status"
          defaultChecked={defaultValues?.status ?? true}
          className="rounded border-border"
        />
        Active (visible on the public website)
      </label>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push("/admin/categories")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
