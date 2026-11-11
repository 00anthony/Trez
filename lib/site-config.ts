export const siteConfig = {
  name: "Trez Construction Group",
  shortName: "Trez",
  tagline: "Central Texas Construction, Built With Precision.",
  description:
    "Trez Construction Group is a Buda, Texas construction company serving the Greater Austin area and surrounding Central Texas communities — residential and commercial concrete, drywall, painting, and flooring.",
  url: "https://www.trezconstruction.com",
  phone: "(512) 216-3804",
  phoneHref: "tel:+15122163804",
  email: "info@trezconstruction.com",
  serviceArea: "Greater Central Texas",
  serviceAreaCities: [
    "Austin",
    "Buda",
    "Kyle",
    "Round Rock",
    "Cedar Park",
    "Georgetown",
    "San Marcos",
    "Pflugerville",
    "Leander",
    "Dripping Springs",
  ],
  responsePromise: "We respond to every estimate request within one business day.",
  hours: "Mon–Sat, 7:00 AM – 8:00 PM",
  social: {
    facebook: "https://www.facebook.com/people/Trez-Construction-Group/61591934102551/",
    instagram: "https://www.instagram.com/trezconstruction/",
  },
  google: {
    gmbUrl: "https://g.page/r/CUtlbdBJf5LJEAE",
    // Placeholder — replace with the real Google Business Profile review link.
    reviewUrl: "https://g.page/r/CUtlbdBJf5LJEAE/review",
    // Shown as-is in the UI — keep as a string so 5.0 doesn't render as "5".
    rating: "5.0",
    reviewCount: 12,
  },
  // Keep order in sync with HeroStats in Hero.tsx
  stats: [
    { value: "26+", label: "Projects Completed" },
    { value: "100%", label: "Insured" },
    { value: "24hr", label: "Estimate Turnaround" },
  ],
  geo: {
    // Buda, TX — home base. The service-area map still uses Austin as its visual hub.
    lat: 30.0852,
    lng: -97.8403,
    coordLabel: "30.0852° N, 97.8403° W — BUDA, TX",
  },
  features: {
    // Audience-specific routes/copy (e.g. /residential, /commercial) — see lib/audience.ts.
    audienceRoutes: true,
    serviceAreaPages: true,
    // Combined /service-areas/[slug]/[service] pages — only generates a page where
    // ServiceArea.relatedServices actually includes that service, so it never produces
    // thin, city-name-swapped pages. Off until there's enough real per-location project
    // content to back more combinations.
    locationServicePages: false,
  },
} as const;
