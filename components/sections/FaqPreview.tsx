import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { getFaqs } from "@/services/faqs";

export async function FaqPreview() {
  const faqs = await getFaqs();
  const preview = faqs.slice(0, 4);

  if (preview.length === 0) return null;

  return (
    <section className="bg-background-secondary py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Have Questions?" title="Frequently Asked Questions" />

        <Reveal>
          <Accordion items={preview} />
        </Reveal>

        <div className="mt-10 text-center">
          <Button href="/faq" variant="secondary">
            View All FAQs
          </Button>
        </div>
      </div>
    </section>
  );
}
