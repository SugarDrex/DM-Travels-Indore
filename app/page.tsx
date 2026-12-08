import ContactLink from "@/components/ContactLink";
import MobileNav from "@/components/MobileNav";
import ScrollProgress from "@/components/ScrollProgress";
import SiteFooter from "@/components/SiteFooter";
import TypingText from "@/components/TypingText";
import { site, telLink, waLink } from "@/lib/site";

const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 font-semibold text-navy transition hover:opacity-90";
const btnPaper =
  "inline-flex items-center justify-center rounded-full bg-paper px-6 py-3 font-semibold text-navy transition hover:opacity-90";
const btnBrand =
  "inline-flex items-center justify-center rounded-full border border-brand px-6 py-3 font-semibold text-brand transition hover:bg-brand hover:text-white";

const typingPhrases = [
  "Innova for family trips",
  "Ertiga for city rides",
  "Mahakal darshan from Indore",
  "Airport and station pickups",
];

const navItems = [
  { href: "#fleet", label: "Fleet" },
  { href: "#routes", label: "Routes" },
  { href: "#spots", label: "Spots" },
  { href: "#map", label: "Map" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

const heroImage = {
  src: "/images/innova-crysta-hero.jpg",
  alt: "Silver Toyota Innova Crysta, seven-seat SUV from DM Travels Indore",
};

const fleetGallery = [
  { src: "/images/innova-crysta-front.jpg", alt: "Silver Toyota Innova Crysta, front three-quarter view" },
  { src: "/images/innova-crysta-rear.jpg", alt: "Rear view of a silver Toyota Innova Crysta" },
  { src: "/images/innova-crysta-temple.jpg", alt: "White Toyota Innova parked at a temple" },
];

const fleet = [
  {
    slug: "innova",
    name: "Toyota Innova Crysta",
    seats: 7,
    bestFor: "Family trips, heavier luggage and longer routes such as Indore to Ujjain or Omkareshwar.",
  },
  {
    slug: "ertiga",
    name: "Maruti Suzuki Ertiga",
    seats: 7,
    bestFor: "Groups and daily city rides, airport transfers, and economical outstation trips.",
  },
];

const routes = [
  { from: "Indore", to: "Ujjain", distance: "About 55 km by road" },
  { from: "Ujjain", to: "Indore", distance: "About 55 km by road" },
  { from: "Indore", to: "Mahakaleshwar Temple, Ujjain", distance: "Darshan trips, one-way or round trip" },
  { from: "Indore Airport", to: "Indore city", distance: "Local transfer" },
  { from: "Indore Junction Station", to: "Indore city", distance: "Local transfer" },
  { from: "Indore", to: "Omkareshwar", distance: "About 77 km by road" },
  { from: "Indore", to: "Maheshwar", distance: "About 90 km by road" },
  { from: "Indore", to: "Mhow", distance: "About 25 km by road" },
];

const spotGroups = [
  {
    title: "Stations and hubs",
    items: [
      { name: "Devi Ahilya Bai Holkar Airport", note: "Indore's airport, with transfers to the city and Ujjain." },
      { name: "Indore Junction railway station", note: "Main railway station for pickups and drops." },
      { name: "Sarwate Bus Stand", note: "Main bus stand in Indore." },
      { name: "Ujjain Junction railway station", note: "Pickups and drops for Ujjain trips." },
    ],
  },
  {
    title: "Around Indore",
    items: [
      { name: "Rajwada Palace", note: "Historic Holkar palace at the city centre." },
      { name: "Sarafa Bazaar", note: "Busy food street that comes alive after dark." },
      { name: "Bada Ganpati Temple", note: "Large Ganesh idol and a popular darshan spot." },
      { name: "Lal Bagh Palace", note: "Royal palace set in gardens." },
      { name: "Kanch Mandir", note: "Temple known for its mirror work." },
    ],
  },
  {
    title: "Around Ujjain",
    items: [
      { name: "Mahakaleshwar Temple", note: "One of the twelve Jyotirlingas." },
      { name: "Mahakal Lok", note: "Riverside temple corridor near the main shrine." },
      { name: "Ram Ghat", note: "Ghats on the Shipra river." },
      { name: "Kal Bhairav Temple", note: "Ancient temple dedicated to Kal Bhairav." },
      { name: "Harsiddhi Temple", note: "Shakti Peeth temple in Ujjain." },
    ],
  },
  {
    title: "Day trips",
    items: [
      { name: "Omkareshwar", note: "Another Jyotirlinga on the Narmada, about 77 km away." },
      { name: "Maheshwar", note: "Riverside ghats and a handloom town, about 90 km away." },
      { name: "Patalpani Waterfall", note: "Seasonal waterfall, about 35 km from Indore." },
      { name: "Mhow", note: "Army town and birthplace of Dr. B. R. Ambedkar, about 25 km away." },
    ],
  },
];

const faqs = [
  {
    q: "Which cities do you cover?",
    a: "Indore and Ujjain, plus day trips to nearby towns such as Omkareshwar and Maheshwar.",
  },
  {
    q: "Which vehicles are available?",
    a: "Toyota Innova Crysta and Maruti Suzuki Ertiga. Both are seven-seat SUVs that suit families, groups and luggage.",
  },
  {
    q: "How do I book a cab?",
    a: "Message us on WhatsApp or call with your pickup point, drop point, date and time. We reply with the fare and vehicle options.",
  },
  {
    q: "Do you pick up from Indore airport and railway station?",
    a: "Yes. Airport and Indore Junction station transfers to the city and to Ujjain are among our common routes.",
  },
  {
    q: "Can you arrange a Mahakaleshwar darshan trip from Indore?",
    a: "Yes. We arrange one-way or round-trip travel from Indore to Mahakaleshwar Temple in Ujjain. Waiting time can be discussed on WhatsApp.",
  },
  {
    q: "Is the office open all day?",
    a: "Yes. We are open 24 hours at 78 Vijay Nagar, Indore. You can call or WhatsApp us at any time.",
  },
  {
    q: "Is there a fixed fare?",
    a: "Fares depend on the route, vehicle, timing and whether the trip is one-way or round trip. Send your route on WhatsApp for an exact quote.",
  },
];

const mapSrc =
  "https://www.google.com/maps?saddr=" +
  encodeURIComponent("Indore, Madhya Pradesh") +
  "&daddr=" +
  encodeURIComponent("Ujjain, Madhya Pradesh") +
  "&output=embed";

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["TaxiService", "LocalBusiness"],
      name: site.name,
      url: site.url,
      image: `${site.url}${heroImage.src}`,
      telephone: site.phone.display,
      ...(site.email ? { email: site.email } : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.geo.lat,
        longitude: site.geo.lng,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      areaServed: [
        { "@type": "City", name: "Indore" },
        { "@type": "City", name: "Ujjain" },
      ],
      ...(site.google.rating
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: site.google.rating.value,
              reviewCount: site.google.rating.count,
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollProgress />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 text-paper backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#top" className="font-display text-2xl font-semibold tracking-tight">
            DM Travels <span className="text-gold">Indore</span>
          </a>
          <ul className="hidden items-center gap-6 text-sm md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition hover:text-gold">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ContactLink
              href={telLink()}
              label="nav_call"
              className="inline-flex rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy"
            >
              Call now
            </ContactLink>
            <ContactLink
              href={waLink()}
              label="nav_whatsapp"
              newTab
              className="hidden rounded-full bg-paper px-4 py-2 text-sm font-semibold text-navy md:inline-flex"
            >
              WhatsApp
            </ContactLink>
          </div>
        </nav>
      </header>

      <main>
        <section id="top" className="bg-navy text-paper">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div>
              <h1 className="font-display text-5xl font-semibold leading-[1.02] md:text-7xl">
                Taxi service in Indore and Ujjain
              </h1>
              <p className="mt-6 min-h-[1.3em] font-display text-3xl text-gold md:text-4xl">
                <TypingText phrases={typingPhrases} />
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
                DM Travels runs comfortable Innova and Ertiga SUVs across Indore and Ujjain, with airport and
                station transfers, city rides and day trips. Book on WhatsApp or call us directly.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <ContactLink href={telLink()} label="hero_call" className={btnGold}>
                  Call {site.phone.display}
                </ContactLink>
                <ContactLink href={waLink()} label="hero_whatsapp" newTab className={btnPaper}>
                  WhatsApp us
                </ContactLink>
              </div>
              <p className="mt-6 text-sm text-paper/70">
                {site.hours} at {site.address.street}, {site.address.locality}.
              </p>
            </div>

            <figure className="overflow-hidden rounded-3xl border border-gold/40 bg-navy">
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                width={1200}
                height={555}
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="p-6 text-paper/80">
                Toyota Innova Crysta, seven seats. Indore to Ujjain is about 55 km by road.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="fleet" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:py-28">
          <h2 className="font-display text-4xl md:text-5xl">Two SUVs, seven seats each</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {fleet.map((car) => (
              <article key={car.slug} className="border-t-2 border-gold pt-6">
                <h3 className="font-display text-3xl">{car.name}</h3>
                <p className="mt-2 text-muted">{car.seats} seats</p>
                <p className="mt-4 leading-relaxed">{car.bestFor}</p>
                <ContactLink
                  href={waLink(`Hi, I want to book the ${car.name}.`)}
                  label={`book_${car.slug}`}
                  newTab
                  className="mt-6 inline-flex font-semibold text-brand underline-offset-4 hover:underline"
                >
                  Book this SUV on WhatsApp
                </ContactLink>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {fleetGallery.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        </section>

        <section id="routes" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 md:pb-28">
          <h2 className="font-display text-4xl md:text-5xl">Routes from Indore and Ujjain</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Distances are approximate road distances. Send your route on WhatsApp for the exact fare.
          </p>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {routes.map((r) => (
              <li
                key={`${r.from}-${r.to}`}
                className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-display text-2xl">
                    {r.from} to {r.to}
                  </p>
                  <p className="text-sm text-muted">{r.distance}</p>
                </div>
                <ContactLink
                  href={waLink(`Hi, I need a fare for ${r.from} to ${r.to}.`)}
                  label="route_fare"
                  newTab
                  className={`${btnBrand} self-start sm:self-auto`}
                >
                  Get fare on WhatsApp
                </ContactLink>
              </li>
            ))}
          </ul>
        </section>

        <section id="spots" className="scroll-mt-20 bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="font-display text-4xl md:text-5xl">Stations, hubs and major spots</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
              {spotGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="font-display text-2xl text-brand">{group.title}</h3>
                  <ul className="mt-5 space-y-5">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm leading-relaxed text-muted">{item.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="map" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:py-28">
          <h2 className="font-display text-4xl md:text-5xl">Where we operate</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Our office is at {site.address.full.replace(", India", "")}. We cover pickups and drops across Indore,
            Ujjain and the roads between them.
          </p>
          <div className="mt-10 overflow-hidden rounded-3xl border border-line">
            <iframe
              title="Route map from Indore to Ujjain"
              src={mapSrc}
              className="h-[380px] w-full md:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.google.mapsQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-semibold text-brand underline-offset-4 hover:underline"
          >
            Open in Google Maps
          </a>
        </section>

        <section id="reviews" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 md:pb-28">
          <h2 className="font-display text-4xl md:text-5xl">Reviews on Google</h2>
          {site.google.rating ? (
            <p className="mt-4 text-lg">
              Rated {site.google.rating.value} out of 5 from {site.google.rating.count} Google reviews.
            </p>
          ) : (
            <p className="mt-4 max-w-2xl text-muted">
              Read what riders say about DM Travels on Google, and share your own trip.
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <ContactLink href={site.google.reviewUrl} label="google_reviews" newTab className={btnBrand}>
              Read reviews on Google
            </ContactLink>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="font-display text-4xl md:text-5xl">Common questions</h2>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="text-3xl leading-none text-gold transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-3xl leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-navy text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="font-display text-4xl md:text-6xl">Book your cab</h2>
            <p className="mt-4 max-w-2xl text-paper/80">
              Tell us your pickup, drop, date and time. We reply with the fare and vehicle options.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ContactLink href={telLink()} label="contact_call" className={btnGold}>
                Call {site.phone.display}
              </ContactLink>
              <ContactLink href={waLink()} label="contact_whatsapp" newTab className={btnPaper}>
                WhatsApp us
              </ContactLink>
            </div>
            <div className="mt-12 grid gap-4 text-paper/80 sm:grid-cols-2">
              <p>
                {site.address.full.replace(", India", "")}. {site.hours}.
              </p>
              {site.email && <p>Email: {site.email}</p>}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileNav />
    </>
  );
}
