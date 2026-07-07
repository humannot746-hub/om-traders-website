import { Reveal } from "@/components/motion/Reveal";
import { stats } from "@/constants/site";

export function Stats() {
  return (
    <section className="border-b border-border bg-background-secondary">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
      </div>
    </section>
  );
}
