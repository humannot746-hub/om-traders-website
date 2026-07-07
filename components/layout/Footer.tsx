import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/icons/SocialIcons";
import { navLinks, siteCopy } from "@/constants/site";
import { getSiteSettings } from "@/services/settings";
import { getCategories } from "@/services/categories";

export async function Footer() {
  const year = new Date().getFullYear();
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);

  return (
    <footer className="bg-background-dark text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <h3 className="text-card-heading font-heading font-bold text-white">
              {settings.companyName}
            </h3>
            <p className="mt-4 text-sm leading-relaxed">{siteCopy.description}</p>
            <div className="mt-6 flex gap-4">
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-full border border-white/20 p-2 hover:border-accent hover:text-accent transition-colors"
              >
                <InstagramIcon width={18} height={18} />
              </a>
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="rounded-full border border-white/20 p-2 hover:border-accent hover:text-accent transition-colors"
              >
                <FacebookIcon width={18} height={18} />
              </a>
              <a
                href={settings.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="rounded-full border border-white/20 p-2 hover:border-accent hover:text-accent transition-colors"
              >
                <YoutubeIcon width={18} height={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              {categories.slice(0, 6).map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products/${category.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-accent" />
                <a href={`tel:${settings.phone}`} className="hover:text-accent transition-colors">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-accent" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          {settings.copyrightText || `© ${year} ${settings.companyName}. All rights reserved.`}
        </div>
      </div>
    </footer>
  );
}
