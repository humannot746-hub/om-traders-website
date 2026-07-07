import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteCopy } from "@/constants/site";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary">
      <div
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(212,175,55,0.35), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.15), transparent 45%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-caption font-semibold uppercase tracking-widest text-accent">
          {siteCopy.serviceArea}
        </span>
        <h1 className="mt-6 text-hero font-heading font-bold text-white">
          Building Dreams with
          <span className="block text-accent">Premium Materials</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-body text-white/80">
          Discover Gujarat&apos;s most refined collection of tiles, granite,
          marble and bath essentials — curated for architects, builders and
          homeowners who accept nothing less than exceptional.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/contact" size="lg">
            Visit Showroom
          </Button>
          <Button href="/request-quote" variant="ghost" size="lg">
            Request Quote
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/60">
        <ChevronDown size={28} />
      </div>
    </section>
  );
}
