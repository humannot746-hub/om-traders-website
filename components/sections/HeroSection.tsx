import { Hero } from "@/components/sections/Hero";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { getActiveHeroSlides } from "@/services/hero";

export async function HeroSection() {
  const slides = await getActiveHeroSlides();
  return slides.length > 0 ? <HeroSlider slides={slides} /> : <Hero />;
}
