import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { getSiteSettings } from "@/services/settings";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read Om Traders' privacy policy on how we collect and use customer information.",
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="prose-content space-y-8 text-sm leading-relaxed text-text-secondary">
          <p>
            Last updated: {new Date().getFullYear()}. This Privacy Policy explains how{" "}
            {settings.companyName} collects, uses and protects information you share with us through
            this website.
          </p>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Information We Collect
            </h2>
            <p className="mt-3">
              We collect information you voluntarily provide through our enquiry and quote
              request forms, including your name, mobile number, email address, city and any
              message or requirement details you share. We do not require you to create an
              account or make an online payment to use this website.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              How We Use Your Information
            </h2>
            <p className="mt-3">
              Information submitted through our forms is used solely to respond to your enquiry,
              prepare quotations, and follow up regarding products or showroom visits. We do not
              sell or rent your personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Cookies & Analytics
            </h2>
            <p className="mt-3">
              This website may use cookies and analytics tools to understand how visitors use our
              site and to improve performance. You can control cookie preferences through your
              browser settings.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              WhatsApp & Phone Communication
            </h2>
            <p className="mt-3">
              If you contact us via WhatsApp or phone, we use the number you provide only to
              respond to your query and, where relevant, follow up on your enquiry.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Data Security
            </h2>
            <p className="mt-3">
              We take reasonable technical and organisational measures to protect the information
              you share with us from unauthorised access, alteration or disclosure.
            </p>
          </div>

          <div>
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about this Privacy Policy, please contact us at{" "}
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
