"use client";

import { ArrowRight } from "lucide-react";
import { whatsappUrl } from "@/config/mentoria";
import { trackWhatsappClick } from "@/lib/mentoria/tracking";
import { WhatsAppIcon } from "./icons";

type Props = {
  /** Seção de origem do clique (vai para o evento whatsapp_click) */
  section: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  icon?: "whatsapp" | "arrow";
};

export default function WhatsAppButton({ section, children, variant = "primary", size = "lg", className = "", icon = "whatsapp" }: Props) {
  const label = typeof children === "string" ? children : section;
  const base =
    "group relative inline-flex items-center justify-center gap-3 rounded-full font-display font-bold uppercase tracking-[0.02em] sm:tracking-[0.04em] transition-all duration-300 focus-visible:outline-offset-4 text-center";
  const sizes = size === "lg" ? "min-h-14 px-7 py-4 text-sm sm:text-[15px]" : "min-h-11 px-5 py-2.5 text-xs sm:text-[13px]";
  const variants =
    variant === "primary"
      ? "text-ink bg-[linear-gradient(100deg,#00DCE8_0%,#2BB8FF_55%,#008DFF_100%)] shadow-[0_10px_40px_-10px_rgba(0,220,232,0.65),inset_0_1px_0_rgba(255,255,255,0.45)] hover:shadow-[0_14px_50px_-8px_rgba(0,220,232,0.85),inset_0_1px_0_rgba(255,255,255,0.5)] hover:-translate-y-0.5 active:translate-y-0"
      : "text-snow border border-cyan/35 bg-cyan/[0.06] hover:bg-cyan/[0.12] hover:border-cyan/60";

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      data-section={section}
      onClick={() => trackWhatsappClick(section, label)}
      className={`${base} ${sizes} ${variants} ${className}`}
    >
      {variant === "primary" ? <span aria-hidden className="btn-shine" /> : null}
      {icon === "whatsapp" ? <WhatsAppIcon className="relative size-5 shrink-0 transition-transform duration-300 group-hover:rotate-[-10deg] group-hover:scale-110" /> : null}
      <span className="relative">{children}</span>
      {icon === "arrow" ? <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /> : null}
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}
