"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ImageUpload } from "@/components/admin/ImageUpload";
import type { HeroSliderActionState } from "@/app/admin/(dashboard)/hero-slider/actions";

type HeroSlideFormProps = {
  action: (state: HeroSliderActionState, formData: FormData) => Promise<HeroSliderActionState>;
  defaultValues?: {
    title: string;
    subtitle: string | null;
    button_text: string | null;
    button_url: string | null;
    image_url: string;
    mobile_image_url: string | null;
    display_order: number;
    status: boolean;
  };
  submitLabel: string;
};

const initialState: HeroSliderActionState = { success: false, message: "" };

export function HeroSlideForm({ action, defaultValues, submitLabel }: HeroSlideFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [imageUrl, setImageUrl] = useState(defaultValues?.image_url ?? "");
  const [mobileImageUrl, setMobileImageUrl] = useState(defaultValues?.mobile_image_url ?? "");

  useEffect(() => {
    if (state.success) {
      router.push("/admin/hero-slider");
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
          Title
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

      <div>
        <label htmlFor="subtitle" className="mb-1.5 block text-sm font-medium text-text-primary">
          Subtitle
        </label>
        <textarea
          id="subtitle"
          name="subtitle"
          rows={2}
          defaultValue={defaultValues?.subtitle ?? ""}
          className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="button_text"
            className="mb-1.5 block text-sm font-medium text-text-primary"
          >
            Button Text
          </label>
          <input
            id="button_text"
            name="button_text"
            type="text"
            defaultValue={defaultValues?.button_text ?? ""}
            placeholder="Request Quote"
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
        </div>
        <div>
          <label
            htmlFor="button_url"
            className="mb-1.5 block text-sm font-medium text-text-primary"
          >
            Button URL
          </label>
          <input
            id="button_url"
            name="button_url"
            type="text"
            defaultValue={defaultValues?.button_url ?? ""}
            placeholder="/request-quote"
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <ImageUpload bucket="hero" value={imageUrl} onChange={setImageUrl} label="Desktop Image" />
      <input type="hidden" name="image_url" value={imageUrl} />
      {state.errors?.image_url && (
        <p className="-mt-3 text-xs text-danger">{state.errors.image_url[0]}</p>
      )}

      <ImageUpload
        bucket="hero"
        value={mobileImageUrl}
        onChange={setMobileImageUrl}
        label="Mobile Image (Optional)"
      />
      <input type="hidden" name="mobile_image_url" value={mobileImageUrl} />

      <div className="grid grid-cols-2 gap-4">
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
        <div className="flex items-end">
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
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push("/admin/hero-slider")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
