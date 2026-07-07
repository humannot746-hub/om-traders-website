"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { SubcategoryActionState } from "@/app/admin/(dashboard)/subcategories/actions";

type CategoryOption = { id: string; name: string };

type SubcategoryFormProps = {
  action: (state: SubcategoryActionState, formData: FormData) => Promise<SubcategoryActionState>;
  categories: CategoryOption[];
  defaultValues?: {
    category_id: string;
    name: string;
    description: string | null;
    display_order: number;
    status: boolean;
  };
  submitLabel: string;
};

const initialState: SubcategoryActionState = { success: false, message: "" };

export function SubcategoryForm({
  action,
  categories,
  defaultValues,
  submitLabel,
}: SubcategoryFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.success) {
      router.push("/admin/subcategories");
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
        <label
          htmlFor="category_id"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          Parent Category
        </label>
        <select
          id="category_id"
          name="category_id"
          defaultValue={defaultValues?.category_id ?? ""}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        >
          <option value="" disabled>
            Select a category
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {state.errors?.category_id && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.category_id[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-primary">
          Subcategory Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={defaultValues?.name}
          placeholder="e.g. Floor Tiles"
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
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
          rows={3}
          defaultValue={defaultValues?.description ?? ""}
          className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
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
        Active
      </label>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push("/admin/subcategories")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
