import type { Audience } from "../types";

/**
 * Audience-specific copy and routing is a framework capability — enabled here
 * for Trez via siteConfig.features.audienceRoutes + `enabled: true` below. A
 * future client can disable it the same way without touching the service-page
 * architecture (see app/[audience]/**).
 */
export const audiences: Audience[] = [
  {
    slug: "residential",
    name: "Residential",
    enabled: true,
    copy: {
      heroHeadline: "Built for Your Home, Start to Finish",
      heroDescription:
        "Foundations, driveways, interior finish-out, and everything in between for homeowners across Central Texas — built to handle expansive clay soil and backed by a written workmanship warranty.",
    },
  },
  {
    slug: "commercial",
    name: "Commercial",
    enabled: true,
    bidRequests: true,
    seo: {
      title: "Commercial Trade Contractor in Austin, TX",
      description:
        "Commercial concrete, drywall, and flooring for general contractors, property managers, and businesses in Austin and across Central Texas.",
    },
    copy: {
      heroHeadline: "Commercial Construction & Light Build-Outs",
      heroDescription:
        "Concrete, tenant finish-out, and light construction for commercial properties across Central Texas — scheduled around your business, not the other way around.",
    },
  },
];
