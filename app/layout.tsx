// app/layout.tsx
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import { site } from "@/lib/site";

const title =
  "Taxi Service in Indore & Ujjain | Innova & Ertiga Cabs | DM Travels Indore";
const description =
  "Book reliable Innova and Ertiga taxi service in Indore and Ujjain. Airport transfers, railway station pickups, Mahakaleshwar darshan, Maheshwar & Mandu trips. Fixed fare, 24×7 WhatsApp booking.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: site.name,
  keywords: [
    "taxi service Indore",
    "cab Indore to Ujjain",
    "Indore to Ujjain taxi",
    "Innova cab Indore",
    "Ertiga cab Indore",
    "Ujjain taxi service",
    "Indore airport taxi",
    "Mahakaleshwar darshan cab",
    "Indore to Maheshwar taxi",
    "Indore to Mandu cab",
    "best taxi service Indore",
    "outstation cab Indore",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // add a good 1200×630 image
        width: 1200,
        height: 630,
        alt: "DM Travels Indore - Innova & Ertiga Taxi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
  other: {
    "geo.region": site.geo.region,
    "geo.placename": site.geo.placename,
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FCFAF4" },
    { media: "(prefers-color-scheme: dark)", color: "#071224" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="pb-24 md:pb-0 antialiased">
        {children}

        {/* Google Analytics / Ads (optional) */}
        {site.ads.id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${site.ads.id}`}
              strategy="afterInteractive"
            />
            <Script id="google-ads" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${site.ads.id}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
