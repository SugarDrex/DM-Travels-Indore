import type { Metadata, Viewport } from "next";
 
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import { site } from "@/lib/site";

// Fonts are downloaded at build time and served from your own domain.
 
 

const title = "Taxi Service in Indore and Ujjain | Innova and Ertiga Cabs | DM Travels Indore";
const description =
  "DM Travels Indore runs Innova and Ertiga cabs between Indore and Ujjain, with airport and railway station transfers, local city rides and Mahakaleshwar darshan trips. Book on WhatsApp or call.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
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
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary", title, description },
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
  // Google Search Console: set NEXT_PUBLIC_GSC_VERIFICATION in Vercel to the code from Search Console.
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION },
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
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"  >
      <body className="pb-20 md:pb-0">
        {children}
        {site.ads.id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${site.ads.id}`}
              strategy="afterInteractive"
            />
            <Script id="google-ads" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.ads.id}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
