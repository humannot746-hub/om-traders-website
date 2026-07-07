import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/constants/site";

export function Process() {
  return (
    <section className="bg-primary py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Our Process"
          description="From browsing to installation, we make choosing premium materials effortless."
          theme="dark"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {processSteps.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.1} className="relative">
              <span className="text-page-heading font-heading font-bold text-white/15">
                {item.step}
              </span>
              <h3 className="-mt-4 text-card-heading font-heading font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-white/70">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
