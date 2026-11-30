"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Quote, X } from "lucide-react";
import { siteConfig, type ImageAsset } from "@/config/mentoria";
import { trackEvent } from "@/lib/mentoria/tracking";

type Slide = { image: ImageAsset; label: string; caption?: string };

/**
 * Galeria de resultados reais. Só é renderizada quando há itens em
 * config/mentoria.ts (results ou testimonials) — fica oculta até lá.
 */
export default function Results() {
  const { results, testimonials } = siteConfig;
  const slides: Slide[] = [
    ...results.map((r) => ({ image: r.image, label: r.category, caption: r.caption })),
    ...testimonials.filter((t) => t.image).map((t) => ({ image: t.image!, label: t.type === "aluno" ? "Depoimento de aluno" : "Depoimento de cliente", caption: t.name })),
  ];
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
    trackEvent("result_image_open", { result_label: slides[i]?.label });
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + slides.length) % slides.length)), [slides.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const textTestimonials = testimonials.filter((t) => t.quote);
  const current = index !== null ? slides[index] : null;

  return (
    <section id="resultados" aria-labelledby="results-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow">Resultados reais</p>
          <h2 id="results-title" className="h2 mt-5">
            Quem vive o mercado tem <span className="text-gradient">experiências e resultados</span> para compartilhar.
          </h2>
        </div>

        {slides.length > 0 ? (
          <ul className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
            {slides.map((s, i) => (
              <li key={s.image.src + i} className="reveal break-inside-avoid">
                <button
                  type="button"
                  onClick={() => open(i)}
                  className="glow-card glow-card-hover group block w-full overflow-hidden p-2 text-left"
                  aria-label={`Ampliar imagem: ${s.label}${s.caption ? ` — ${s.caption}` : ""}`}
                >
                  <div className="relative overflow-hidden rounded-xl">
                    <Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 92vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                    <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-ink/70 text-cyan opacity-0 backdrop-blur transition-opacity group-hover:opacity-100" aria-hidden>
                      <Maximize2 className="size-4" />
                    </span>
                  </div>
                  <div className="px-2 pb-1 pt-3">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-cyan uppercase">{s.label}</p>
                    {s.caption ? <p className="mt-1 text-sm text-mist">{s.caption}</p> : null}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {textTestimonials.length > 0 ? (
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {textTestimonials.map((t) => (
              <li key={t.name + t.quote} className="reveal glow-card p-6">
                <Quote className="size-6 text-cyan/70" aria-hidden />
                <blockquote className="mt-3 text-[15px] leading-relaxed text-snow/90">{t.quote}</blockquote>
                <p className="mt-4 font-display text-sm font-bold text-snow">{t.name}</p>
                <p className="text-xs text-mist">{t.role}</p>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="reveal mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-mist/70">
          Resultados anteriores não garantem resultados futuros. Os resultados variam conforme a aplicação das estratégias, dedicação, investimento e condições de mercado.
        </p>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto max-h-[92dvh] w-[min(1100px,94vw)] overflow-visible bg-transparent p-0 text-snow backdrop:bg-ink/90 backdrop:backdrop-blur-md"
        aria-label="Imagem ampliada"
      >
        {current ? (
          <div className="relative">
            <Image src={current.image.src} alt={current.image.alt} width={current.image.width} height={current.image.height} sizes="94vw" className="mx-auto max-h-[80dvh] w-auto rounded-2xl border border-line object-contain" />
            <p className="mt-3 text-center text-sm text-mist">
              <span className="font-semibold text-cyan">{current.label}</span>
              {current.caption ? ` — ${current.caption}` : ""}
            </p>
            <button type="button" onClick={close} className="absolute -top-3 right-0 grid size-11 -translate-y-full place-items-center rounded-full border border-line bg-navy text-snow" aria-label="Fechar">
              <X className="size-5" />
            </button>
            {slides.length > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/80 text-snow" aria-label="Imagem anterior">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/80 text-snow" aria-label="Próxima imagem">
                  <ChevronRight className="size-5" />
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
