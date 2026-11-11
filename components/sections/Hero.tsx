"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Eyebrow from "../ui/Eyebrow";
import { siteConfig } from "../../lib/site-config";
import { media } from "../../lib/media";
import { GoogleIcon } from "../ui/GoogleIcon";
import { InsuranceLogo } from "../ui/InsuranceLogo";

export default function Hero() {
  type HeroStat = {
    icon?: ReactNode;
    value: string;
    label: string;
  };

  const heroStats: HeroStat[] = [
    siteConfig.stats[0], // Projects Completed
    {
      icon: (
        <InsuranceLogo className="h-4 w-auto md:h-5" />
      ),
      value: siteConfig.stats[1].value,   // "100%"
      label: siteConfig.stats[1].label,   // "Insured"
    },
    {
      icon: <GoogleIcon className="h-4 w-4" />,
      value: `${siteConfig.google.rating} ★`,
      label: `${siteConfig.google.reviewCount} Google Reviews`,
    },
    siteConfig.stats[2], // Estimate Turnaround
  ];
  return (
    <section id="top" className="relative flex min-h-svh w-full items-end overflow-hidden  pt-32">
      {/* Cinematic background: swap the <video> source for real jobsite footage.
          poured-concrete.mp4 / drone-flyover.mp4 in /public/video/ */}
      <div className="absolute inset-0 -z-30">
        <video
          className="h-full w-full object-cover opacity-[0.95] z-50 absolute inset-0"
          autoPlay
          muted
          loop
          playsInline
          
          poster=""
        >
          <source src={media.hero.default} type="video/mp4" />
        </video>
        
      </div>

      {/* Dark gradient overlay for legibility */}
      <div className="absolute inset-0 -z-20 bg-linear-to-t from-ink via-ink/40 to-ink/10" />
      <div className="absolute inset-0 -z-20 bg-linear-to-r from-ink/60 via-transparent to-ink/60" />

      {/* Animated construction grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,234,227,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,234,227,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 40%, black 40%, transparent 90%)",
        }}
      />

      <Container className="relative z-10 pb-28 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Eyebrow light className="mb-6">
            {siteConfig.geo.coordLabel}
          </Eyebrow>

          <h1 className="max-w-5xl font-display text-[9.5vw] leading-[0.95] font-extrabold uppercase tracking-tight text-concrete text-balance sm:text-[6.5vw] md:text-[5vw] lg:text-[4.25rem]">
            Residential &amp; Commercial Concrete, Drywall &amp; Flooring in Austin, TX
          </h1>

          <p className="mt-5 font-display text-2xl font-bold uppercase tracking-tight text-concrete/90 md:text-3xl">
            Built with Purpose.{" "}
            <span className="text-oxblood-light">Finished with Quality.</span>
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-concrete/75 md:text-lg">
            Trez Construction Group is based in Buda, Texas, serving the
            Greater Austin area and surrounding Central Texas communities. We
            provide residential and commercial concrete, drywall, painting,
            and flooring services for homeowners, general contractors,
            property managers, and businesses.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#contact" variant="primary">
              Get Free Estimate
            </Button>
            <Button 
              href="#projects" 
              variant="secondary" 
              icon={false} 
              style={{
                borderColor: "",
              }}
            >
              View Projects
            </Button>
          </div>
        </motion.div>

        {/* Floating glass stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 gap-3 md:mt-20 md:flex md:flex-wrap md:gap-4"
        >
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-none border border-concrete/12 bg-charcoal/40 px-5 py-4 backdrop-blur-md md:px-7 md:py-5"
            >
              <div className="flex items-center gap-2">
                {stat.icon && <span className="shrink-0">{stat.icon}</span>}
                <span className="font-display text-2xl font-bold text-concrete md:text-3xl">
                  {stat.value}
                </span>
              </div>
              <div className="mt-1 font-mono text-[10px] tracking-[0.18em] text-steel uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="font-mono text-[10px] tracking-[0.3em] text-steel">SCROLL</span>
        <motion.span
          className="h-8 w-px bg-steel/60"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
}
