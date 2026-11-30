import Image from "next/image";
import { siteConfig } from "@/config/mentoria";

/** Logo oficial (definido em config/mentoria.ts). Enquanto não houver arquivo,
 *  mostra uma marca tipográfica provisória. */
export default function Logo({ className = "", height = 36, priority = false }: { className?: string; height?: number; priority?: boolean }) {
  const logo = siteConfig.brand.logo;
  if (logo) {
    const width = Math.round((logo.width / logo.height) * height);
    return <Image src={logo.src} alt={logo.alt} width={width} height={height} className={`h-auto w-auto select-none ${className}`} style={{ height }} priority={priority} draggable={false} />;
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label={siteConfig.brand.name} role="img">
      <svg viewBox="0 0 64 64" style={{ height, width: height }} aria-hidden="true">
        <defs>
          <linearGradient id="lg-mark" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#008DFF" />
            <stop offset="1" stopColor="#00DCE8" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#0C141B" stroke="rgba(0,220,232,.35)" />
        <path d="M14 44 L26 30 L34 38 L50 20" fill="none" stroke="url(#lg-mark)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 20 H50 V30" fill="none" stroke="url(#lg-mark)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="flex flex-col leading-none" aria-hidden="true">
        <span className="font-display text-[15px] font-extrabold tracking-[0.06em] text-snow">MARCHA</span>
        <span className="font-display text-[10px] font-semibold tracking-[0.28em] text-cyan">NO TRÁFEGO</span>
      </span>
    </span>
  );
}
