import type { ReactNode } from "react";
import ContactLink from "@/components/ContactLink";
import { site, telLink, waLink } from "@/lib/site";

type FooterLink = {
  text: string;
  href: string;
  contact?: string; // tracking label; set for links that start a booking
  newTab?: boolean;
};

const routeNames = [
  "Indore to Ujjain",
  "Ujjain to Indore",
  "Indore to Mahakaleshwar darshan",
  "Indore to Omkareshwar",
  "Indore to Maheshwar",
  "Indore to Mhow",
];

const serviceNames = [
  "Airport transfers",
  "Railway station pickups",
  "City rides in Indore",
  "Outstation round trips",
];

const routeLinks: FooterLink[] = routeNames.map((text) => ({
  text,
  href: waLink(`Hi, I need a fare for ${text}.`),
  contact: "footer_route",
  newTab: true,
}));

const serviceLinks: FooterLink[] = serviceNames.map((text) => ({
  text,
  href: waLink(`Hi, I need a ${text.toLowerCase()} booking.`),
  contact: "footer_service",
  newTab: true,
}));

const exploreLinks: FooterLink[] = [
  { text: "Fleet", href: "#fleet" },
  { text: "Routes", href: "#routes" },
  { text: "Stations and spots", href: "#spots" },
  { text: "Map", href: "#map" },
  { text: "Reviews", href: "#reviews" },
  { text: "FAQ", href: "#faq" },
  { text: "Privacy policy", href: "/privacy" },
  { text: "Terms", href: "/terms" },
];

const socials = [
  { label: "Instagram", url: site.social.instagram },
  { label: "Facebook", url: site.social.facebook },
].filter((s) => s.url);

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-gold">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.text}>
            {link.contact ? (
              <ContactLink
                href={link.href}
                label={link.contact}
                newTab={link.newTab}
                className="transition hover:text-gold"
              >
                {link.text}
              </ContactLink>
            ) : (
              <a href={link.href} className="transition hover:text-gold">
                {link.text}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-paper/80">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-semibold text-paper">
            DM Travels <span className="text-gold">Indore</span>
          </p>
          <p className="mt-4 max-w-xs leading-relaxed">
            Cab service across Indore and Ujjain, with Innova and Ertiga SUVs for airport transfers, city rides
            and darshan trips.
          </p>

          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <ContactLink href={telLink()} label="footer_call" className="transition hover:text-gold">
                {site.phone.display}
              </ContactLink>
            </li>
            <li>
              <ContactLink
                href={waLink()}
                label="footer_whatsapp"
                newTab
                className="transition hover:text-gold"
              >
                Book on WhatsApp
              </ContactLink>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="transition hover:text-gold">
                  {site.email}
                </a>
              </li>
            )}
            <li>{site.address.full}</li>
            <li>{site.hours}</li>
          </ul>

          {socials.length > 0 && (
            <ul className="mt-5 flex gap-5 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 transition hover:text-gold hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <FooterColumn title="Popular routes" links={routeLinks} />
        <FooterColumn title="Services" links={serviceLinks} />
        <FooterColumn title="Explore" links={exploreLinks} />
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>Serving Indore, Ujjain, Omkareshwar, Maheshwar and Mhow.</p>
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
