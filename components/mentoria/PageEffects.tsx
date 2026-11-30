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
        const pct = h > 0 ? Math.round((window.scrollY / h) * 100) : 100;
        for (const m of marks) {
          if (pct >= m && !sent.has(m)) {
            sent.add(m);
            trackScrollDepth(m);
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
