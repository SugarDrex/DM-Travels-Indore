import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | DM Travels Indore",
  description: "How DM Travels Indore handles information when you visit this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 leading-relaxed">
      <a href="/" className="text-sm font-semibold text-brand underline-offset-4 hover:underline">
        Back to home
      </a>
      <h1 className="mt-8 font-display text-5xl">Privacy Policy</h1>
      <p className="mt-4 text-muted">Last updated: December 2026</p>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="font-display text-2xl text-brand">Information on this website</h2>
          <p className="mt-3">
            This website has no customer accounts, booking forms or database. We do not store the details you
            might share with us here.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-brand">When you call or message us</h2>
          <p className="mt-3">
            Tapping Call or WhatsApp opens your phone app. Details you share in those conversations go to that
            service and to us, and we use them only to arrange your trip.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-brand">Advertising and analytics</h2>
          <p className="mt-3">
            If we use Google Ads or Google Analytics, Google may set cookies and record information such as the
            pages you view and the buttons you tap, to measure and improve advertising. You can control cookies
            in your browser settings. Google&apos;s own policies are at policies.google.com.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-brand">Maps</h2>
          <p className="mt-3">The route map is provided by Google Maps. Google may collect information when the map loads.</p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-brand">Your choices</h2>
          <p className="mt-3">
            To ask what information we hold about you, or to have it removed, contact us using the phone or
            WhatsApp details on this website.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-brand">Contact</h2>
          <p className="mt-3">
            {site.name}, Indore, Madhya Pradesh, India. Phone: {site.phone.display}.
          </p>
        </section>
      </div>
    </main>
  );
}
