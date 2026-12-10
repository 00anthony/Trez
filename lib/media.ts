export const media = {
  logo: {
    full: "/logo/logo-full-light.png",
    icon: "/logo/logo-icon-light.png",
    wordmarkHeader: "/logo/logo-wordmark-header-light.png",
    wordmark: "/logo/logo-wordmark-light.png",
    wordmarkSubtext: "/logo/logo-wordmark-subtext-light.png",
  },
  // Each poster is the frame at `posterTime` seconds into its video. It shows
  // while the video loads (and instead of it on phones / reduced motion), and
  // the video starts playing from that same moment so the swap is seamless.
  hero: {
    default: { src: "/video/hero-loop-720p.mp4", poster: "/video/hero-loop-poster-3s.webp", posterTime: 3 },
    residential: { src: "/video/hero-loop-720p.mp4", poster: "/video/hero-loop-poster-3s.webp", posterTime: 3 },
    commercial: {
      src: "/video/hero-loop-commercial-720p.mp4",
      poster: "/video/hero-loop-commercial-poster-3s.webp",
      posterTime: 3,
    },
  },
  about: {
    poster: "/about/about-poster.png",
    // Light variant of public/logo/Acuity_Insurance.svg (grey wordmark recoloured for dark backgrounds).
    insuranceLogo: "/logo/Acuity_Insurance-light.svg",
  },
  og: {
    image: "/og-image.png",
  },
} as const;

export type HeroVideoSource = { src: string; poster: string; posterTime: number };

/** Picks the hero video for a given audience, falling back to the neutral default. */
export function getHeroVideo(audience?: string): HeroVideoSource {
  if (audience === "residential") return media.hero.residential;
  if (audience === "commercial") return media.hero.commercial;
  return media.hero.default;
}
