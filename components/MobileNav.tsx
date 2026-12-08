"use client";

import { useEffect, useState, type ReactNode } from "react";
import ContactLink from "@/components/ContactLink";
import { site, telLink, waLink } from "@/lib/site";

const sectionIds = ["top", "fleet", "routes", "spots", "map", "reviews", "faq", "contact"];

const menuLinks = [
  { href: "#top", label: "Home" },
  { href: "#fleet", label: "Fleet" },
  { href: "#routes", label: "Routes" },
  { href: "#spots", label: "Stations and spots" },
  { href: "#map", label: "Map" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const tabClass = (isActive: boolean) =>
  `flex flex-col items-center gap-1 py-2 transition ${isActive ? "text-gold" : "text-muted"}`;

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

// Bottom tab bar for phones, with a centre WhatsApp button and a full menu sheet.
export default function MobileNav() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  // Highlight the tab for the section currently on screen.
  useEffect(() => {
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll while the menu is open, and close it with the Escape key.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="mx-auto grid max-w-md grid-cols-5 items-end px-2 text-[11px] font-semibold">
          <li>
            <a
              href="#top"
              className={tabClass(active === "top")}
              aria-current={active === "top" ? "location" : undefined}
            >
              <Icon>
                <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />
              </Icon>
              Home
            </a>
          </li>
          <li>
            <a
              href="#fleet"
              className={tabClass(active === "fleet")}
              aria-current={active === "fleet" ? "location" : undefined}
            >
              <Icon>
                <path d="M3 15v-3l2.5-5h13L21 12v3H3z" />
                <circle cx="7" cy="17.5" r="1.5" />
                <circle cx="17" cy="17.5" r="1.5" />
              </Icon>
              Fleet
            </a>
          </li>
          <li className="flex justify-center">
            <ContactLink
              href={waLink()}
              label="mobile_book"
              newTab
              className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy shadow-lg ring-4 ring-surface"
            >
              <span className="sr-only">Book on WhatsApp</span>
              <Icon>
                <path d="M4 5h16v11H9l-5 4z" />
              </Icon>
            </ContactLink>
          </li>
          <li>
            <a
              href="#routes"
              className={tabClass(active === "routes")}
              aria-current={active === "routes" ? "location" : undefined}
            >
              <Icon>
                <circle cx="6" cy="18" r="2" />
                <circle cx="18" cy="6" r="2" />
                <path d="M8 18h5a3.5 3.5 0 0 0 0-7h-2a3.5 3.5 0 0 1 0-7h5" />
              </Icon>
              Routes
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={tabClass(open)}
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <Icon>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </Icon>
              Menu
            </button>
          </li>
        </ul>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-labelledby="menu-title">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-navy/60"
          />
          <div
            className="absolute inset-x-0 bottom-0 max-h-[90vh] animate-sheetUp overflow-y-auto rounded-t-3xl bg-bg px-6 pt-4 shadow-2xl"
            style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
          >
            <div className="mx-auto h-1.5 w-12 rounded-full bg-line" />

            <div className="mt-5 flex items-center justify-between">
              <h2 id="menu-title" className="font-display text-3xl">
                Menu
              </h2>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                autoFocus
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line"
              >
                <Icon>
                  <path d="M6 6l12 12M18 6L6 18" />
                </Icon>
              </button>
            </div>

            <ul className="mt-6 divide-y divide-line border-y border-line">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-2xl transition hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3">
              <ContactLink
                href={telLink()}
                label="menu_call"
                className="flex items-center justify-center rounded-full bg-gold px-6 py-4 font-semibold text-navy"
              >
                Call {site.phone.display}
              </ContactLink>
              <ContactLink
                href={waLink()}
                label="menu_whatsapp"
                newTab
                className="flex items-center justify-center rounded-full border border-brand px-6 py-4 font-semibold text-brand"
              >
                Book on WhatsApp
              </ContactLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
