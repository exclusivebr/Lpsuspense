"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

export const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#a-mentoria", label: "A mentoria" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#networking", label: "Networking" },
  { href: "#comunidade", label: "Comunidade" },
  { href: "#app", label: "O app" },
  { href: "#seu-mentor", label: "Seu mentor" },
  { href: "#resultados", label: "Resultados" },
  { href: "#duvidas", label: "Dúvidas" },
];

export default function Header({ showResults }: { showResults: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const items = NAV.filter((n) => showResults || n.href !== "#resultados");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca no menu a seção que está na tela
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let current = items[0].href;
      for (const n of items) {
        const el = document.querySelector<HTMLElement>(n.href);
        if (el && el.getBoundingClientRect().top <= line) current = n.href;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showResults]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "border-b border-line bg-ink/70 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"
      }`}
    >
      {/* Progresso de leitura */}
      <div aria-hidden className="read-progress absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-cyan to-blue" />
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <a href="#inicio" className="shrink-0" aria-label="Marcha no Tráfego — voltar ao início">
          <Logo height={52} priority />
        </a>

        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {items.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={active === n.href ? "true" : undefined}
                  className={`relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-300 hover:text-snow ${
                    active === n.href ? "bg-cyan/[0.08] text-snow" : "text-mist"
                  }`}
                >
                  {n.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-cyan to-blue transition-transform duration-500 ${
                      active === n.href ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <WhatsAppButton section="header" size="md">
              QUERO PARTICIPAR
            </WhatsAppButton>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line text-snow xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-ink/95 backdrop-blur-xl xl:hidden"
      >
        <nav aria-label="Navegação móvel" className="container-x py-6">
          <ul className="flex flex-col">
            {items.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between border-b border-line py-4 font-display text-lg font-semibold ${active === n.href ? "text-cyan" : "text-snow"}`}
                >
                  {n.label}
                  <ChevronRight className="size-5 text-mist/50" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <WhatsAppButton section="menu_mobile" className="mt-8 w-full">
            QUERO PARTICIPAR
          </WhatsAppButton>
        </nav>
      </div>
    </header>
  );
}
