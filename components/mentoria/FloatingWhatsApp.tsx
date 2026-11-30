"use client";

import { useEffect, useState } from "react";
import { whatsappUrl } from "@/config/mentoria";
import { trackInstagramClick, trackWhatsappClick } from "@/lib/mentoria/tracking";
import { WhatsAppIcon } from "./icons";

/**
 * - Botão flutuante (desktop/tablet) e barra fixa inferior (celular), exibidos após o hero.
 * - Rastreia também links simples marcados com data-wa-section / data-track.
 */
export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-wa-section],[data-track]");
      if (!a) return;
      if (a.dataset.waSection) trackWhatsappClick(a.dataset.waSection, a.textContent?.trim() || a.dataset.waSection);
      if (a.dataset.track === "instagram_footer") trackInstagramClick("rodape");
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const href = whatsappUrl();

  return (
    <>
      {/* Botão flutuante */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsappClick("botao_flutuante", "WhatsApp flutuante")}
        aria-label="Falar com a equipe pelo WhatsApp (abre em nova aba)"
        className={`fixed bottom-6 right-6 z-40 hidden size-16 place-items-center rounded-full text-ink transition-all duration-500 sm:grid ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
        style={{ background: "linear-gradient(140deg,#00DCE8,#008DFF)", boxShadow: "0 12px 40px -8px rgba(0,220,232,.7)" }}
      >
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan/60" />
        <WhatsAppIcon className="relative size-7" />
      </a>

      {/* Barra fixa no celular */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/85 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-500 sm:hidden ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsappClick("barra_mobile", "QUERO PARTICIPAR")}
          className="flex min-h-13 items-center justify-center gap-2.5 rounded-full font-display text-sm font-bold tracking-[0.04em] text-ink"
          style={{ background: "linear-gradient(100deg,#00DCE8,#2BB8FF 55%,#008DFF)" }}
        >
          <WhatsAppIcon className="size-5" />
          QUERO PARTICIPAR DA MENTORIA
          <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
        </a>
      </div>
    </>
  );
}
