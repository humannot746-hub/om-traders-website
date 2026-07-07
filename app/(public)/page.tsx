import { Suspense } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { Stats } from "@/components/sections/Stats";
import { Categories } from "@/components/sections/Categories";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { BrandsCollection } from "@/components/sections/BrandsCollection";
import { FaqPreview } from "@/components/sections/FaqPreview";
import { ContactCta } from "@/components/sections/ContactCta";
import { SectionSkeleton } from "@/components/ui/SectionSkeleton";

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<div className="min-h-[90vh] bg-primary" />}>
        <HeroSection />
      </Suspense>
      <Stats />
      <Suspense fallback={<SectionSkeleton />}>
        <Categories />
      </Suspense>
      <Suspense fallback={<SectionSkeleton className="bg-background-secondary py-24" />}>
        <FeaturedProducts />
      </Suspense>
      <WhyChooseUs />
      <Suspense fallback={<SectionSkeleton className="bg-background-secondary py-24" />}>
        <GalleryPreview />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <Testimonials />
      </Suspense>
      <Process />
      <BrandsCollection />
      <Suspense fallback={<SectionSkeleton className="bg-background-secondary py-24" />}>
        <FaqPreview />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <ContactCta />
      </Suspense>
    </>
  );
}
