"use client";

import { ReactNode, useSyncExternalStore } from "react";
import Image from "next/image";
import clsx from "clsx";
import type { HeroVideoSource } from "../../lib/media";

// The video only loads on tablet/desktop widths for visitors who haven't asked
// for reduced motion; everyone else (and the server render) gets the poster.
const VIDEO_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(VIDEO_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function shouldPlayVideo() {
  // Chromium-only Network Information API: respects the browser's data-saver mode.
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return window.matchMedia(VIDEO_QUERY).matches && !saveData;
}

/**
 * Full-bleed hero background: the poster frame renders immediately (and is all
 * that phones, data-saver, and reduced-motion visitors get); the looping video
 * mounts on top of it otherwise, starting at the poster's timestamp.
 * `children` are overlay layers painted above the media. Pass the z-index via
 * `className`; for negative z-indexes the parent <section> needs `isolate` (or
 * no background of its own) so the layers aren't painted behind it.
 */
export default function HeroVideo({
  video,
  className,
  children,
}: {
  video: HeroVideoSource;
  className?: string;
  children?: ReactNode;
}) {
  const playVideo = useSyncExternalStore(subscribe, shouldPlayVideo, () => false);

  return (
    <div aria-hidden className={clsx("pointer-events-none absolute inset-0", className)}>
      <Image src={video.poster} alt="" fill sizes="100vw" fetchPriority="high" className="object-cover" />
      {playVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={video.poster}
        >
          <source src={`${video.src}#t=${video.posterTime}`} type="video/mp4" />
        </video>
      )}
      {children}
    </div>
  );
}

/** Legibility overlays shared by the service / interior page heroes. */
export function PageHeroOverlays() {
  return (
    <>
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-ink/20" />
      <div className="absolute inset-0 bg-linear-to-r from-ink/70 via-ink/20 to-transparent" />
    </>
  );
}
