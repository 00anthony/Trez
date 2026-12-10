import type { Service, ServiceContent } from "../types";

export const services: Service[] = [
  {
    slug: "driveways",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Concrete Driveways",
        short: "Broom, stamped & exposed-aggregate finishes built for Texas heat.",
        description:
          "Engineered driveways that resist cracking through triple-digit summers and clay-soil shift, finished to match your home's architecture.",
        bullets: ["Reinforced base & rebar grid", "Broom, stamped, or exposed aggregate", "Expansion joint engineering"],
        image: "/services/concrete-driveway.webp",
      },
      residential: {
        name: "Residential Concrete Driveways",
        short: "Broom, stamped & exposed-aggregate finishes built for Texas heat.",
        description:
          "Engineered driveways that resist cracking through triple-digit summers and clay-soil shift, finished to match your home's architecture.",
        bullets: ["Reinforced base & rebar grid", "Broom, stamped, or exposed aggregate", "Expansion joint engineering"],
        image: "/services/concrete-driveway.webp",
      },
      commercial: {
        name: "Commercial Driveways & Approach Pads",
        short: "Load-rated approach pads and parking driveways for commercial properties.",
        description:
          "Reinforced driveway and approach-pad pours engineered for repeated heavy-vehicle traffic — retail lots, offices, and light-industrial sites.",
        bullets: ["Reinforced for delivery & fleet traffic", "ADA-compliant approach grading", "Scheduled around business hours"],
        image: "/services/light-commercial.avif",
      },
    },
  },
  {
    slug: "patios",
    audiences: ["residential"],
    content: {
      default: {
        name: "Patios & Outdoor Living",
        short: "Backyard slabs, covered patios, and pool decks designed to host.",
        description:
          "From a simple broom-finish patio to a stamped, multi-level outdoor living space, built to extend your home outward.",
        bullets: ["Stamped & stained finishes", "Integrated drainage design", "Pairs with pergolas & outdoor kitchens"],
        image: "/services/patio-outdoor.jpg",
      },
    },
  },
  {
    slug: "sidewalks",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Sidewalks & Walkways",
        short: "Code-compliant walkways for homes, HOAs, and commercial sites.",
        description:
          "ADA-aware sidewalk and walkway pours for residential lots, subdivisions, and commercial properties across Central Texas.",
        bullets: ["ADA slope compliance", "HOA & municipal permitting support", "Decorative border options"],
        image: "/services/sidewalk.webp",
      },
      residential: {
        name: "Residential Sidewalks & Walkways",
        short: "Code-compliant walkways for homes and HOA communities.",
        description:
          "ADA-aware sidewalk and walkway pours for residential lots and subdivisions, coordinated with HOA design guidelines.",
        bullets: ["ADA slope compliance", "HOA design-guideline coordination", "Decorative border options"],
        image: "/services/sidewalk.webp",
      },
      commercial: {
        name: "Commercial Sidewalks & Pathways",
        short: "Municipal-inspected walkways for commercial and retail properties.",
        description:
          "Sidewalk and pathway pours for commercial sites, coordinated with municipal permitting and inspection requirements.",
        bullets: ["Municipal permitting support", "ADA slope compliance", "Scheduled around business operations"],
        image: "/services/sidewalk.webp",
      },
    },
  },
  {
    slug: "foundations",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Foundations",
        short: "Slab, pier & beam, and grade-beam foundations engineered for Texas clay.",
        description:
          "Foundation work engineered specifically for expansive Central Texas clay soil, from new-build slabs to structural repair.",
        bullets: ["Post-tensioned & rebar slabs", "Soil-specific engineering", "Foundation leveling & repair"],
        image: "/services/foundation.webp",
      },
      residential: {
        name: "Residential Foundations",
        short: "Slab and pier & beam foundations engineered for Texas clay.",
        description:
          "Foundation work engineered specifically for expansive Central Texas clay soil, from new-build slabs to structural repair for homes.",
        bullets: ["Post-tensioned & rebar slabs", "Soil-specific engineering", "Foundation leveling & repair"],
        image: "/services/foundation.webp",
      },
      commercial: {
        name: "Commercial Foundations",
        short: "Grade-beam and load-rated foundations for commercial builds.",
        description:
          "Foundation systems engineered for commercial structures and light-industrial buildings, built to spec and coordinated with your GC's schedule.",
        bullets: ["Grade-beam & load-rated foundations", "Soil-specific engineering", "GC schedule coordination"],
        image: "/services/foundation.webp",
      },
    },
  },
  {
    slug: "slabs",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Slabs",
        short: "Garage, shop, and equipment pad slabs built to load spec.",
        description:
          "Flat, level, load-rated slabs for garages, workshops, RV pads, and equipment pads — poured to the tolerance your project needs.",
        bullets: ["Vapor barrier & moisture control", "Load-rated for shops & equipment", "Fast-track scheduling available"],
        image: "/services/slab-foundation.webp",
      },
      residential: {
        name: "Residential Slabs",
        short: "Garage, shop, and RV pad slabs built to load spec.",
        description:
          "Flat, level, load-rated slabs for garages, workshops, and RV pads — poured to the tolerance your project needs.",
        bullets: ["Vapor barrier & moisture control", "Load-rated for shops & vehicles", "Fast-track scheduling available"],
        image: "/services/slab-foundation.webp",
      },
      commercial: {
        name: "Commercial Slabs & Pads",
        short: "Load-rated equipment and flatwork pads for commercial sites.",
        description:
          "Interior flatwork and equipment-pad slabs for commercial and light-industrial properties, finished to spec and scheduled around active operations.",
        bullets: ["Load-rated for equipment & racking", "Vapor barrier & moisture control", "Fast-track scheduling available"],
        image: "/services/light-commercial.avif",
      },
    },
  },
  {
    slug: "concrete-repair",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Concrete Repair",
        short: "Crack injection, mudjacking, and slab replacement.",
        description:
          "Repair work for settled, cracked, or spalling concrete — from surface patching to full section replacement.",
        bullets: ["Mudjacking & slab lifting", "Structural crack injection", "Spall & surface repair"],
        image: "/services/repair.webp",
      },
      residential: {
        name: "Residential Concrete Repair",
        short: "Crack injection, mudjacking, and slab replacement for homes.",
        description:
          "Repair work for settled, cracked, or spalling residential concrete — from surface patching to full section replacement.",
        bullets: ["Mudjacking & slab lifting", "Structural crack injection", "Spall & surface repair"],
        image: "/services/repair.webp",
      },
      commercial: {
        name: "Commercial Concrete Repair",
        short: "Repair and resurfacing for commercial flatwork and pads.",
        description:
          "Repair work for commercial slabs and flatwork — crack injection, mudjacking, and section replacement scheduled to minimize business disruption.",
        bullets: ["Mudjacking & slab lifting", "Structural crack injection", "Scheduled around business hours"],
        image: "/services/repair.webp",
      },
    },
  },
  {
    slug: "residential-construction",
    audiences: ["residential"],
    content: {
      default: {
        name: "Residential Construction",
        short: "Additions, remodels, and ground-up residential builds.",
        description:
          "Full residential construction services, from foundation to finish, for additions, remodels, and custom homes.",
        bullets: ["Additions & remodels", "Custom home construction", "In-house project management"],
        image: "/services/residential-construction.jpg",
      },
    },
  },
  {
    slug: "commercial-construction",
    audiences: ["commercial"],
    content: {
      default: {
        name: "Light Commercial Construction",
        short: "Tenant finish-out, pads, and light commercial build-outs.",
        description:
          "Commercial construction and light build-outs for retail spaces, parking areas, and small commercial properties.",
        bullets: ["Commercial pads & flatwork", "Tenant finish-out", "Bonded & insured crews"],
        image: "/services/light-commercial.avif",
      },
    },
  },
  {
    slug: "underground-water-and-sewer",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Underground Water & Sewer",
        short: "Water and sewer line installation, repair, and replacement.",
        description:
          "Wet utilities installation for underground water and sewer lines — trenching, installation, repair, and tie-ins, handled as part of new construction or as a standalone repair.",
        bullets: ["Water & sewer line installation", "Trenching & excavation", "Leak detection & line repair"],
        image: "/services/sewage-residential.webp",
        seo: {
          title: "Wet Utilities Installation — Water & Sewer",
          description:
            "Wet utilities installation across Central Texas — underground water and sewer line installation, repair, and tie-ins for homes and commercial sites.",
        },
      },
      residential: {
        name: "Residential Water & Sewer Lines",
        short: "Water and sewer line repair and replacement for homes.",
        description:
          "Underground water and sewer line repair, replacement, and installation for homeowners — from a single line break to a full re-pipe.",
        bullets: ["Water & sewer line repair and replacement", "Trenching & excavation", "Leak detection & line locating"],
        image: "/services/sewage-residential.webp"
      },
      commercial: {
        name: "Commercial Underground Utilities",
        short: "Water, sewer, and site utility installation for commercial properties.",
        description:
          "Underground water and sewer utility installation and tie-ins for commercial and light-industrial sites, coordinated with the rest of your site development.",
        bullets: ["Site utility installation & tie-ins", "Trenching & excavation", "Coordinated with GC & municipal inspection"],
        image: "/services/sewage-commercial.jpg"
      },
    },
  },
  {
    slug: "drywall",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Drywall Installation & Repair",
        short: "Hang, finish, and repair drywall for additions, remodels, and build-outs.",
        description:
          "Full drywall installation from framing to final finish — hanging, taping, texturing, and repair work integrated with our construction and remodeling projects.",
        bullets: ["Hang, tape, float & texture", "Patch & repair for existing walls", "Level 4/5 finish available"],
        image: "/services/drywall-residential.jpg",
        seo: {
          title: "Drywall Installation & Repair in Austin, TX",
          description:
            "Drywall installation and repair in Austin and across Central Texas — hanging, taping, texturing, and finishing for additions, remodels, and commercial build-outs.",
        },
      },
      residential: {
        name: "Residential Drywall",
        short: "Hang, finish, and repair drywall for additions, remodels, and repairs.",
        description:
          "Drywall installation and repair for home additions, remodels, and everyday wall damage — hung and finished to match existing texture.",
        bullets: ["Hang, tape, float & texture", "Patch & repair for existing walls", "Texture matching for seamless repairs"],
        image: "/services/drywall-residential.jpg",
      },
      commercial: {
        name: "Commercial Drywall & Tenant Finish-Out",
        short: "Drywall installation for tenant finish-out and commercial build-outs.",
        description:
          "Drywall hanging and finishing for tenant build-outs and commercial remodels, scheduled to keep your project on the general contractor's timeline.",
        bullets: ["Tenant finish-out scheduling", "Fire-rated & sound-rated assemblies", "Level 4/5 finish available"],
        image: "/services/drywall-commercial.webp",
      },
    },
  },
  {
    slug: "interior-flooring",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Interior Flooring",
        short: "Tile, vinyl, and wood flooring installed as part of your build or remodel.",
        description:
          "Flooring installation — tile, luxury vinyl, and wood — coordinated with our construction and remodeling projects from subfloor to finish.",
        bullets: ["Tile, vinyl & wood installation", "Subfloor prep & leveling", "Coordinated with remodel timelines"],
        image: "/services/flooring-residential.jpg",
        seo: {
          title: "Residential & Commercial Flooring in Austin, TX",
          description:
            "Residential and commercial flooring installation in Austin and across Central Texas — tile, luxury vinyl, and wood flooring installed from subfloor to finish for homes and commercial spaces.",
        },
      },
      residential: {
        name: "Residential Flooring",
        short: "Tile, vinyl, and wood flooring for home remodels and additions.",
        description:
          "Flooring installation for home remodels and additions — tile, luxury vinyl plank, and wood, matched to the rest of your build.",
        bullets: ["Tile, vinyl & wood installation", "Subfloor prep & leveling", "Matched to existing home finishes"],
        image: "/services/flooring-residential.jpg",
      },
      commercial: {
        name: "Commercial Flooring",
        short: "Durable tile and vinyl flooring for tenant finish-out and commercial spaces.",
        description:
          "Commercial-grade tile and vinyl flooring installation for tenant finish-out and retail build-outs, installed on schedule with the rest of the build.",
        bullets: ["Commercial-grade tile & vinyl", "Subfloor prep & leveling", "Scheduled around tenant finish-out"],
        image: "/services/flooring-commercial.jpg",
      },
    },
  },
  {
    slug: "painting",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Painting",
        short: "Walls, ceilings, and trim painted clean and finished right.",
        description:
          "Painting for homes and commercial spaces — surface prep, priming, and finish coats — on its own or as the final step after our drywall and remodel work.",
        bullets: ["Surface prep, patching & priming", "Walls, ceilings & trim", "Coordinated with drywall & remodel work"],
        image: "/services/painting.webp",
        seo: {
          title: "Painting Services in Austin, TX",
          description:
            "Residential and commercial painting in Austin and across Central Texas — surface prep, priming, and clean finish coats for walls, ceilings, and trim.",
        },
      },
      residential: {
        name: "Residential Painting",
        short: "Interior painting for remodels, additions, and refreshes.",
        description:
          "Painting for homeowners — from a single room refresh to a whole-home repaint after a remodel — with careful prep and protection of your floors and furnishings.",
        bullets: ["Surface prep, patching & priming", "Walls, ceilings & trim", "Furniture & floor protection"],
        image: "/services/painting.webp",
      },
      commercial: {
        name: "Commercial Painting",
        short: "Painting for tenant finish-out and commercial spaces.",
        description:
          "Commercial painting for tenant finish-out, office, and retail spaces, scheduled to keep your project on the general contractor's timeline or around business hours.",
        bullets: ["Tenant finish-out painting", "Scheduled around business operations", "Coordinated with drywall & flooring trades"],
        image: "/services/painting.webp",
      },
    },
  },
  {
    slug: "custom-project",
    audiences: ["residential", "commercial"],
    content: {
      default: {
        name: "Custom Project",
        short: "One point of contact from permit to final walkthrough.",
        description:
          "Full-service custom projects where we coordinate every trade on your project so you have a single point of accountability.",
        bullets: ["Permitting & inspections", "Subcontractor coordination", "Fixed-scope project timelines"],
        image: "/services/blueprint.webp",
      },
      residential: {
        name: "Custom Residential Projects",
        short: "One point of contact from permit to final walkthrough.",
        description:
          "Full-service custom residential projects where we coordinate every trade so you have a single point of accountability.",
        bullets: ["Permitting & inspections", "Subcontractor coordination", "Fixed-scope project timelines"],
        image: "/services/blueprint.webp",
      },
      commercial: {
        name: "Custom Commercial Projects",
        short: "One point of contact from permit to final walkthrough.",
        description:
          "Full-service custom commercial projects where we coordinate every trade and subcontractor so your GC has a single point of accountability.",
        bullets: ["Permitting & inspections", "Subcontractor coordination", "Fixed-scope project timelines"],
        image: "/services/blueprint.webp",
      },
    },
  },

];

/** Services grouped under the /services/concrete overview page. */
export const concreteServiceSlugs = ["driveways", "patios", "sidewalks", "foundations", "slabs", "concrete-repair"];

/** Copy for the /services/concrete overview page (not a service of its own). */
export const concreteOverview: ServiceContent = {
  name: "Concrete",
  short: "Driveways, patios, sidewalks, foundations, slabs, and concrete repair.",
  description:
    "Driveways, patios, sidewalks, foundations, slabs, and concrete repair for homes and businesses across Austin, Buda, and Central Texas.",
  longDescription:
    "Trez Construction Group is a concrete contractor based in Buda, serving Austin and the surrounding Central Texas area. We pour driveways, patios, sidewalks, foundations, and slabs, and repair existing concrete for homeowners, general contractors, property managers, and businesses. Central Texas sits on expansive clay soil that swells and shrinks with moisture — the leading cause of premature cracking — so every pour starts with base prep, reinforcement, and control joints planned for that movement, and every job starts with a written, itemized estimate.",
  bullets: [
    "Residential & commercial concrete",
    "Base prep & reinforcement engineered for Texas clay",
    "Driveways, patios, foundations, slabs & repair",
    "Written, itemized estimates",
  ],
  image: "/services/concrete-driveway.webp",
  seo: {
    title: "Concrete Contractor in Austin, TX",
    description:
      "Concrete contractor in Austin, TX — driveways, patios, sidewalks, foundations, slabs, and concrete repair for homes and commercial properties. Based in Buda, serving Central Texas.",
  },
};

/** A card on the homepage "Featured" tab. */
export type FeaturedServiceCard = {
  /** React key and service-icons lookup. */
  key: string;
  href: string;
  content: Pick<ServiceContent, "name" | "short" | "image">;
};

function defaultContent(slug: string): ServiceContent {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service.content.default;
}

/**
 * General service categories for the homepage "Featured" tab. The /services
 * directory and the Residential/Commercial tabs keep the specific services.
 * Images match each destination page's hero.
 */
export const featuredServiceCards: FeaturedServiceCard[] = [
  { key: "concrete", href: "/services/concrete", content: concreteOverview },
  {
    key: "drywall-framing",
    href: "/services/drywall",
    content: {
      ...defaultContent("drywall"),
      name: "Drywall & Framing",
      short: "Framing, drywall hanging, and finishing for additions, remodels, and build-outs.",
    },
  },
  { key: "painting", href: "/services/painting", content: defaultContent("painting") },
  {
    key: "flooring",
    href: "/services/interior-flooring",
    content: { ...defaultContent("interior-flooring"), name: "Flooring" },
  },
];
