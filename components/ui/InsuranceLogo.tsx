import { media } from "../../lib/media";

export function InsuranceLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    // Plain <img>: a tiny static SVG gains nothing from next/image optimization.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={media.about.insuranceLogo} alt="Acuity Insurance" width={104} height={29} className={className} />
  );
}
