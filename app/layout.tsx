import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "../lib/site-config";
import { media } from "../lib/media";
import StickyMobileCTA from "../components/ui/StickyMobileCTA";
import AppShell from "../components/AppShell";

/**
 * Fonts are loaded via <link> in <head> rather than next/font/google.
 * This keeps the build free of a build-time fetch to Google's font API
 * (handy in network-restricted CI / sandboxed environments) while still
 * giving the browser the real family at runtime. Swap for next/font/google
 * at any time if you'd rather self-host / inline the font files.
 */

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `Concrete, Drywall & Flooring Contractors in Austin, TX | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Buda-based concrete, drywall, painting & flooring contractor serving Austin and Central Texas. Residential and commercial work. Insured, with free estimates.",
  keywords: [
    "concrete contractor Austin TX",
    "drywall installation Austin TX",
    "drywall repair Austin",
    "flooring installation Austin TX",
    "commercial flooring Austin",
    "commercial trade contractor Austin",
    "construction company Austin TX",
    "construction company Buda TX",
    "concrete contractor Central Texas",
    "concrete driveways Austin",
    "wet utilities installation Austin",
    "water and sewer line repair Austin",
    "residential construction Central Texas",
    "commercial construction Austin",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `Concrete, Drywall & Flooring Contractors in Austin, TX | ${siteConfig.name}`,
    description:
      "Buda-based concrete, drywall, painting & flooring contractor serving Austin and Central Texas. Residential and commercial work. Insured, with free estimates.",
    siteName: siteConfig.name,
    images: [{ url: media.og.image, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Concrete, Drywall & Flooring Contractors in Austin, TX | ${siteConfig.name}`,
    description:
      "Concrete, drywall & flooring contractors serving Austin and Central Texas. Insured, with free estimates.",
    images: [media.og.image],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteConfig.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.name,
      description: siteConfig.description,
      url: siteConfig.url,
      telephone: siteConfig.phoneHref.replace("tel:", ""),
      email: siteConfig.email,
      priceRange: "$$",
      areaServed: siteConfig.serviceAreaCities.map((city) => ({
        "@type": "City",
        name: city,
      })),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Buda",
        addressRegion: "TX",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.geo.lat,
        longitude: siteConfig.geo.lng,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:00",
        closes: "20:00",
      },
      sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: { "@id": `${siteConfig.url}/#business` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-ink text-concrete">
        <AppShell>{children}</AppShell>
        <StickyMobileCTA />
      </body>
    </html>
  );
}
