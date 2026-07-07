import { ShieldCheck, Award, Users, MapPinned, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseUs } from "@/constants/site";

const icons: LucideIcon[] = [Award, Users, ShieldCheck, MapPinned];

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Why Om Traders"
        title="Built on Trust, Chosen for Quality"
      />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {whyChooseUs.map((item, index) => {
          const Icon = icons[index % icons.length];
          return (
            <Reveal key={item.title} delay={index * 0.1}>
              <div className="rounded-card border border-border bg-white p-8 text-center shadow-card transition-shadow duration-300 hover:shadow-hero">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
                  <Icon size={26} />
                </div>
                <h3 className="mt-5 text-card-heading font-heading font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
