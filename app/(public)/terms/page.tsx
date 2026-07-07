import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { getSiteSettings } from "@/services/settings";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the terms and conditions for using the Om Traders website.",
};

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8 text-sm leading-relaxed text-text-secondary">
          <p>
            Last updated: {new Date().getFullYear()}. By using this website, you agree to the
            following terms and conditions.
          </p>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Website Purpose
            </h2>
            <p className="mt-3">
              This website is an informational showcase for {settings.companyName}&apos;s products
              and services. It is not an e-commerce platform — no products are sold, and no
              payments are processed through this website. All purchases are completed in person
              at our showroom or through direct arrangement with our sales team.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Product Information
            </h2>
            <p className="mt-3">
              We aim to display accurate product details, including material, finish, colour and
              size. However, natural materials such as marble, granite and natural stone may show
              variation from the images shown, and final availability, pricing and specifications
              should be confirmed with our team before purchase.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Enquiries & Quotations
            </h2>
            <p className="mt-3">
              Submitting an enquiry or quote request does not constitute a binding order. All
              quotations are subject to confirmation of availability, final measurements and
              agreement with our sales team.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Intellectual Property
            </h2>
            <p className="mt-3">
              All content on this website, including text, images and branding, is the property
              of {settings.companyName} unless otherwise stated, and may not be reproduced without
              permission.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Limitation of Liability
            </h2>
            <p className="mt-3">
              While we strive for accuracy, {settings.companyName} is not liable for any indirect loss
              arising from reliance on information published on this website.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Contact Us
            </h2>
            <p className="mt-3">
              For questions about these terms, please contact us at{" "}
              <a href={`mailto:${settings.email}`} className="text-secondary hover:underline">
                {settings.email}
              </a>{" "}
              or {settings.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
