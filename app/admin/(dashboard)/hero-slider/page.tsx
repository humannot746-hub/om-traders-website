import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { HeroSliderTable } from "@/components/admin/hero-slider/HeroSliderTable";

export const metadata: Metadata = { title: "Hero Slider | Om Traders Admin" };

export default async function AdminHeroSliderPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("hero_sliders")
    .select("id, title, display_order, status")
    .order("display_order", { ascending: true });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-heading font-heading font-bold text-text-primary">
            Hero Slider
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage the homepage banner slides.
          </p>
        </div>
        <Button href="/admin/hero-slider/new">
          <Plus size={16} />
          Add Slide
        </Button>
      </div>

      <HeroSliderTable slides={data ?? []} />
    </div>
  );
}
