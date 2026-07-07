import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getSiteSettings } from "@/services/settings";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Om Traders for tiles, granite, marble and bath fittings in Anand, Gujarat. Call, WhatsApp or visit our showroom.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const mapQuery = encodeURIComponent(settings.address);

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Om Traders"
        description="Have a question or want to visit the showroom? We're here to help."
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-card border border-border bg-white p-8 shadow-card">
              <h2 className="text-card-heading font-heading font-bold text-text-primary">
                Showroom Details
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-secondary" />
                  <span className="text-text-secondary">{settings.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="shrink-0 text-secondary" />
                  <a href={`tel:${settings.phone}`} className="text-text-secondary hover:text-secondary">
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="shrink-0 text-secondary" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-text-secondary hover:text-secondary"
                  >
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={20} className="mt-0.5 shrink-0 text-secondary" />
                  <div className="space-y-1 text-text-secondary">
                    {settings.businessHours.map((entry) => (
                      <p key={entry.day}>
                        <span className="font-medium text-text-primary">{entry.day}:</span>{" "}
                        {entry.hours}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <Button href={`tel:${settings.phone}`} className="w-full">
                  <Phone size={18} />
                  Call Now
                </Button>
                <Button
                  href={`https://wa.me/${settings.whatsapp}`}
                  variant="secondary"
                  className="w-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} />
                  WhatsApp Us
                </Button>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-card">
              <iframe
                title="Om Traders showroom location"
                src={
                  settings.googleMapUrl ||
                  `https://maps.google.com/maps?q=${mapQuery}&t=&z=12&ie=UTF8&iwloc=&output=embed`
                }
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-button bg-white px-4 py-2 text-sm font-medium text-primary shadow-card hover:bg-accent hover:text-white transition-colors"
              >
                <Navigation size={16} />
                Get Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-card border border-border bg-white p-8 shadow-card">
              <h2 className="text-card-heading font-heading font-bold text-text-primary">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                Fill out the form and our team will get back to you shortly.
              </p>
              <div className="mt-6">
                <EnquiryForm submitLabel="Send Message" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
