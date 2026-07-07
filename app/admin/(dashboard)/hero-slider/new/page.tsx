import type { Metadata } from "next";
import { HeroSlideForm } from "@/components/admin/hero-slider/HeroSlideForm";
import { createHeroSlide } from "@/app/admin/(dashboard)/hero-slider/actions";

export const metadata: Metadata = { title: "Add Slide | Om Traders Admin" };

export default function NewHeroSlidePage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Add Slide</h1>
        <p className="mt-1 text-sm text-text-secondary">Create a new homepage banner slide.</p>
      </div>

      <div className="rounded-card border border-border bg-white p-8 shadow-card">
        <HeroSlideForm action={createHeroSlide} submitLabel="Create Slide" />
      </div>
    </div>
  );
}
