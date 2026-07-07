import { Phone, MessageCircle, Navigation } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { getSiteSettings } from "@/services/settings";

export async function ContactCta() {
  const settings = await getSiteSettings();
  const mapQuery = encodeURIComponent(settings.address);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 overflow-hidden rounded-card bg-gradient-to-br from-primary to-secondary shadow-hero lg:grid-cols-2">
        <Reveal className="flex flex-col justify-center p-10 lg:p-14">
          <span className="text-caption font-semibold uppercase tracking-widest text-accent">
            Visit Us
          </span>
          <h2 className="mt-2 text-section-heading font-heading font-bold text-white">
            Experience Every Material In Person
          </h2>
          <p className="mt-4 text-body text-white/80">
            Our showroom in {settings.address} is open for walk-ins. Bring your
            floor plan and let our team help you choose the perfect finish.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={`tel:${settings.phone}`} size="lg">
              <Phone size={18} />
              Call Now
            </Button>
            <Button
              href={`https://wa.me/${settings.whatsapp}`}
              variant="ghost"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </Button>
          </div>
        </Reveal>

        <div className="relative min-h-[320px]">
          <iframe
            title="Om Traders showroom location"
            src={
              settings.googleMapUrl ||
              `https://maps.google.com/maps?q=${mapQuery}&t=&z=11&ie=UTF8&iwloc=&output=embed`
            }
            className="absolute inset-0 h-full w-full border-0 grayscale-[20%]"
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
    </section>
  );
}
