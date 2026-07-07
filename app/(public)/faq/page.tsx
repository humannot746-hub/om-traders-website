import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FaqBrowser } from "@/components/faq/FaqBrowser";
import { getFaqs } from "@/services/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about Om Traders' products, showroom visits, delivery and pricing.",
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Frequently Asked Questions"
        description="Can't find what you're looking for? Reach out to our team directly."
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <FaqBrowser items={faqs} />
      </section>
    </>
  );
}
