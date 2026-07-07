import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getCategories } from "@/services/categories";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a personalised quotation from Om Traders for tiles, granite, marble, natural stone, quartz or sanitary ware.",
};

export default async function RequestQuotePage() {
  const categories = await getCategories();

  return (
    <>
      <PageHero
        eyebrow="Get a Quotation"
        title="Request a Quote"
        description="Tell us about your project and we'll get back to you with a tailored quotation."
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Request Quote" }]} />

      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-card border border-border bg-white p-8 shadow-card">
          <EnquiryForm submitLabel="Request Quote" showProductSelect categories={categories} />
        </div>
      </section>
    </>
  );
}
