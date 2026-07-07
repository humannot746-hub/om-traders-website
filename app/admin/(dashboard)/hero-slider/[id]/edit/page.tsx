import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { HeroSlideForm } from "@/components/admin/hero-slider/HeroSlideForm";
import { updateHeroSlide } from "@/app/admin/(dashboard)/hero-slider/actions";

export const metadata: Metadata = { title: "Edit Slide | Om Traders Admin" };

export default async function EditHeroSlidePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: slide } = await supabase
    .from("hero_sliders")
    .select(
      "id, title, subtitle, button_text, button_url, image_url, mobile_image_url, display_order, status",
    )
    .eq("id", id)
    .single();

  if (!slide) notFound();

  const boundAction = updateHeroSlide.bind(null, id);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Edit Slide</h1>
        <p className="mt-1 text-sm text-text-secondary">Update &ldquo;{slide.title}&rdquo;.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <HeroSlideForm action={boundAction} defaultValues={slide} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
