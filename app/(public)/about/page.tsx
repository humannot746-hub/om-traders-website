import type { Metadata } from "next";
import { Compass, Target, ShieldCheck, Handshake, Award, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { GalleryCard } from "@/components/ui/GalleryCard";
import { stats, siteCopy } from "@/constants/site";
import { getFeaturedGalleryItems } from "@/services/gallery";
import { getSiteSettings } from "@/services/settings";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Om Traders' story, mission and values as a premium building materials showroom in Anand, Gujarat.",
};

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "Every product is checked for finish, durability and consistency.",
  },
  {
    icon: Handshake,
    title: "Customer Trust",
    description: "Long-term relationships built on honest advice, not upselling.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability",
    description: "Consistent stock and dependable timelines for every project size.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description: "Constantly refreshing our collections to match design trends.",
  },
];

export default async function AboutPage() {
  const [featuredWork, settings] = await Promise.all([
    getFeaturedGalleryItems(3),
    getSiteSettings(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="About Om Traders"
        title="A Showroom Built on Trust"
        description="For over a decade, Om Traders has helped homeowners, architects and builders across Central Gujarat find the right material for every project."
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-section-heading font-heading font-bold text-text-primary">
            Our Story
          </h2>
          <p className="mt-4 text-body leading-relaxed text-text-secondary">
            Om Traders began as a small local showroom in {settings.address} with a
            simple goal: bring genuinely premium building materials to customers
            who previously had to travel to larger cities to find them. Over the
            years, we&apos;ve grown into a trusted destination for tiles, granite,
            marble, natural stone and bath essentials across {siteCopy.serviceArea}.
          </p>
          <p className="mt-4 text-body leading-relaxed text-text-secondary">
            What hasn&apos;t changed is our approach — every customer, whether
            building a single home or managing a large commercial project,
            receives the same attention, honest guidance and access to our full
            showroom experience.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <Reveal className="rounded-card border border-border bg-background-secondary p-8">
            <Compass className="text-secondary" size={32} />
            <h3 className="mt-4 text-card-heading font-heading font-bold text-text-primary">
              Our Mission
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              To make premium building materials accessible, understandable and
              enjoyable to choose — backed by expert guidance at every step.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-card border border-border bg-background-secondary p-8">
            <Target className="text-secondary" size={32} />
            <h3 className="mt-4 text-card-heading font-heading font-bold text-text-primary">
              Our Vision
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              To be recognised as Gujarat&apos;s most trusted name in building
              materials, known equally for our range and our integrity.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What We Stand For" title="Our Values" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.1}>
                <div className="rounded-card bg-white p-8 text-center shadow-card">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
                    <value.icon size={26} />
                  </div>
                  <h3 className="mt-5 text-card-heading font-heading font-bold text-text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Journey" title="Achievements So Far" />
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.1} className="text-center">
              <p className="text-page-heading font-heading font-bold text-primary">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-text-secondary">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-background-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="A Glimpse" title="From Our Showroom & Projects" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {featuredWork.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.1}>
                <GalleryCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
