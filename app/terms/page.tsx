import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms | DM Travels Indore",
  description: "Booking terms and information notes for DM Travels Indore.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 leading-relaxed">
      <a href="/" className="text-sm font-semibold text-brand underline-offset-4 hover:underline">
        Back to home
      </a>
      <h1 className="mt-8 font-display text-5xl">Terms</h1>
      <p className="mt-4 text-muted">Last updated: December 2026</p>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="font-display text-2xl text-brand">Bookings</h2>
          <p className="mt-3">
            Bookings are made by phone or WhatsApp. The fare, vehicle, pickup time and drop point are confirmed
            with you before the trip. Cancellation terms are agreed when you book.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-brand">Route and vehicle information</h2>
          <p className="mt-3">
            Distances, travel times and vehicle details shown on this website are approximate and can change.
            Please confirm the details when you book.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-brand">Changes</h2>
          <p className="mt-3">
            We may update these terms from time to time. The date at the top shows when they were last changed.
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
