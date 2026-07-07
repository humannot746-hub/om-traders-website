"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ImageUpload } from "@/components/admin/ImageUpload";
import type { GalleryActionState } from "@/app/admin/(dashboard)/gallery/actions";

type GalleryFormProps = {
  action: (state: GalleryActionState, formData: FormData) => Promise<GalleryActionState>;
  defaultValues?: {
    title: string;
    location: string | null;
    description: string | null;
    image_url: string;
    featured: boolean;
    display_order: number;
    status: boolean;
  };
  submitLabel: string;
};

const initialState: GalleryActionState = { success: false, message: "" };

export function GalleryForm({ action, defaultValues, submitLabel }: GalleryFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [imageUrl, setImageUrl] = useState(defaultValues?.image_url ?? "");

  useEffect(() => {
    if (state.success) {
      router.push("/admin/gallery");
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
        <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-text-primary">
          Project Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={defaultValues?.title}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.title && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.title[0]}</p>
        )}
      </div>

      <ImageUpload bucket="gallery" value={imageUrl} onChange={setImageUrl} />
      <input type="hidden" name="image_url" value={imageUrl} />
      {state.errors?.image_url && (
        <p className="-mt-3 text-xs text-danger">{state.errors.image_url[0]}</p>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="location" className="mb-1.5 block text-sm font-medium text-text-primary">
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            defaultValue={defaultValues?.location ?? ""}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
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

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm text-text-primary">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={defaultValues?.featured ?? false}
            className="rounded border-border"
          />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm text-text-primary">
          <input
            type="checkbox"
            name="status"
            defaultChecked={defaultValues?.status ?? true}
            className="rounded border-border"
          />
          Active
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={() => router.push("/admin/gallery")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
