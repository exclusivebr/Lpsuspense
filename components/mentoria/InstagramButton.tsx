"use client";

import { siteConfig } from "@/config/mentoria";
import { trackInstagramClick } from "@/lib/mentoria/tracking";
import { InstagramIcon } from "./icons";

export default function InstagramButton({ section, children, className = "" }: { section: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={siteConfig.mentor.instagram.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackInstagramClick(section)}
      className={`inline-flex shrink-0 whitespace-nowrap min-h-12 items-center justify-center gap-2.5 rounded-full border border-cyan/35 bg-cyan/[0.06] px-6 py-3 font-display text-[13px] font-bold tracking-[0.04em] text-snow uppercase transition-all hover:border-cyan/60 hover:bg-cyan/[0.12] ${className}`}
    >
      <InstagramIcon className="size-[18px] text-cyan" />
      {children}
      <span className="sr-only"> (abre o Instagram em nova aba)</span>
    </a>
  );
}
