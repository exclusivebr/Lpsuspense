"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { trackFaq } from "@/lib/mentoria/tracking";
import { FAQ } from "./faq-data";



function Item({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = useId();
  return (
    <li className={`rounded-2xl border transition-colors duration-300 ${open ? "border-cyan/40 bg-navy" : "border-line bg-navy/40 hover:border-mist/30"}`}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => {
            setOpen((v) => !v);
            trackFaq(q, open ? "close" : "open");
          }}
          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
        >
          <span className="font-display text-[15px] font-semibold text-snow sm:text-base">{q}</span>
          <span className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${open ? "rotate-45 border-cyan/60 bg-cyan/10 text-cyan" : "border-line text-mist"}`}>
            <Plus className="size-4" aria-hidden />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={`grid transition-[grid-template-rows] duration-400 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="px-5 pb-5 text-[15px] leading-relaxed text-mist sm:px-6">{a}</p>
        </div>
      </div>
    </li>
  );
}

export default function Faq() {
  return (
    <section id="duvidas" aria-labelledby="faq-title" className="relative py-24 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Dúvidas</p>
          <h2 id="faq-title" className="h2 mt-5">Perguntas <span className="text-gradient">frequentes</span></h2>
          <p className="mt-5 text-mist">Não encontrou o que procurava? Fale com nossa equipe pelo WhatsApp.</p>
        </div>
        <ul className="reveal space-y-3">
          {FAQ.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}
