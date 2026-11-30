"use client";

import { useEffect } from "react";
import { exposeConsentApi, getAttribution, trackPageView, trackScrollDepth } from "@/lib/mentoria/tracking";

/** Animações de entrada, visualização da página, profundidade de rolagem e API de consentimento. */
export default function PageEffects() {
  useEffect(() => {
    exposeConsentApi();
    getAttribution();
    trackPageView();

    // Revelação na rolagem
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      els.forEach((el) => io!.observe(el));
    }

    // Contadores (ex.: 0 → 60) quando o número aparece na tela
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count-to]"));
    let countIo: IntersectionObserver | null = null;
    if (!reduce && "IntersectionObserver" in window) {
      countIo = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            countIo?.unobserve(el);
            const to = Number(el.dataset.countTo) || 0;
            const start = performance.now();
            const dur = 1600;
            const tick = (now: number) => {
              const t = Math.min(1, (now - start) / dur);
              el.textContent = String(Math.round(to * (1 - Math.pow(1 - t, 3))));
              if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        },
        { threshold: 0.6 },
      );
      counters.forEach((el) => countIo!.observe(el));
    }

    // Luz que acompanha o cursor nos cards
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    // Profundidade de rolagem
    const marks = [25, 50, 75, 90, 100];
    const sent = new Set<number>();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = h > 0 ? Math.min(1, window.scrollY / h) : 1;
        document.documentElement.style.setProperty("--scroll", ratio.toFixed(4));
        const pct = Math.round(ratio * 100);
        for (const m of marks) {
          if (pct >= m && !sent.has(m)) {
            sent.add(m);
            trackScrollDepth(m);
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io?.disconnect();
      countIo?.disconnect();
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
