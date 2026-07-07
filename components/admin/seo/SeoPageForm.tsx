"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { SeoActionState } from "@/app/admin/(dashboard)/seo/actions";

type SeoPageFormProps = {
  action: (state: SeoActionState, formData: FormData) => Promise<SeoActionState>;
  defaultValues?: {
    page_path: string;
    meta_title: string | null;
    meta_description: string | null;
    canonical_url: string | null;
    og_image_url: string | null;
  };
  submitLabel: string;
};

const initialState: SeoActionState = { success: false, message: "" };

export function SeoPageForm({ action, defaultValues, submitLabel }: SeoPageFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.success) {
      router.push("/admin/seo");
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
        <label htmlFor="page_path" className="mb-1.5 block text-sm font-medium text-text-primary">
          Page Path
        </label>
        <input
          id="page_path"
          name="page_path"
          type="text"
          placeholder="/products/granite"
          defaultValue={defaultValues?.page_path}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.page_path && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.page_path[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="meta_title" className="mb-1.5 block text-sm font-medium text-text-primary">
          Meta Title
        </label>
        <input
          id="meta_title"
          name="meta_title"
          type="text"
          maxLength={60}
          defaultValue={defaultValues?.meta_title ?? ""}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
      </div>

      <div>
        <label
          htmlFor="meta_description"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          Meta Description
        </label>
        <textarea
          id="meta_description"
          name="meta_description"
          rows={3}
          maxLength={160}
          defaultValue={defaultValues?.meta_description ?? ""}
          className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
      </div>

      <div>
        <label
          htmlFor="canonical_url"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          Canonical URL
        </label>
        <input
          id="canonical_url"
          name="canonical_url"
          type="text"
          defaultValue={defaultValues?.canonical_url ?? ""}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
      </div>

      <div>
        <label
          htmlFor="og_image_url"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          Open Graph Image URL
        </label>
        <input
          id="og_image_url"
          name="og_image_url"
          type="text"
          defaultValue={defaultValues?.og_image_url ?? ""}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.og_image_url && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.og_image_url[0]}</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={() => router.push("/admin/seo")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
