// Edit this file to update contact details, address, social links, Google links and tracking.
// No database is used: everything here is static and ships with the page.

export type Rating = { value: number; count: number };

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dmtravelsindore.co.in";

export const site = {
  name: "DM Travels Indore",
  url: siteUrl,

  // Primary call and WhatsApp number, from Google Business Profile.
  // WhatsApp needs digits only, with country code 91.
  phone: { display: "+91 99936 94934", tel: "+919993694934" },
  whatsapp: { number: "919993694934", message: "Hello DM Travels, I would like to book a cab." },
  email: "",

  address: {
    street: "78 Vijay Nagar",
    locality: "Indore",
    region: "Madhya Pradesh",
    postalCode: "452010",
    country: "IN",
    full: "78 Vijay Nagar, Indore, Madhya Pradesh 452010, India",
  },
  hours: "Open 24 hours",

  // Leave a link empty to hide it in the footer.
  social: { instagram: "", facebook: "" },

  // Approximate centre of Vijay Nagar, Indore. Replace with the exact pin from your Business Profile if it differs.
  geo: { lat: 22.7533, lng: 75.8937, region: "IN-MP", placename: "Indore" },

  google: {
    // Paste your "Write a review" link from Google Business Profile here.
    reviewUrl: "https://www.google.com/search?q=DM+Travels+Indore+reviews",
    mapsQuery: "DM Travels Indore, 78 Vijay Nagar, Indore, Madhya Pradesh 452010",
    // Only fill this with real figures from your Google profile. Leave null until then.
    // Fake or invented ratings in structured data can get a site penalized.
    rating: null as Rating | null,
  },

  ads: {
    // Set NEXT_PUBLIC_GOOGLE_ADS_ID in Vercel (for example AW-1234567890).
    id: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  },
};

export const waLink = (text: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;

export const telLink = () => `tel:${site.phone.tel}`;
