"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/mentoria";
import { readConsent, updateConsent } from "@/lib/mentoria/tracking";

/** Aviso de cookies (LGPD). Pode ser substituído por uma CMP externa em config/mentoria.ts. */
export default function ConsentBanner() {
  const [show, setShow] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [ads, setAds] = useState(true);

  useEffect(() => {
    if (siteConfig.consent.mode !== "banner") return;
    if (!readConsent().decided) {
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-open-consent]")) {
        const c = readConsent();
        setAnalytics(c.analytics || !c.decided);
        setAds(c.ads || !c.decided);
        setCustom(true);
        setShow(true);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!show) return null;

  const save = (a: boolean, d: boolean) => {
    updateConsent({ analytics: a, ads: d });
    setShow(false);
  };

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="consent-title" className="fixed inset-x-3 bottom-24 z-[60] mx-auto max-w-xl sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0">
      <div className="glow-card rounded-2xl p-5 shadow-2xl shadow-black/70 backdrop-blur-xl">
        <p id="consent-title" className="font-display text-sm font-bold text-snow">Sua privacidade</p>
        <p className="mt-2 text-[13px] leading-relaxed text-mist">
          Usamos cookies para medir a audiência e melhorar nossos anúncios. Você pode aceitar, recusar ou escolher.{" "}
          <a href={siteConfig.legal.privacyUrl} className="text-cyan underline-offset-2 hover:underline">Política de Privacidade</a>.
        </p>
        {custom ? (
          <div className="mt-4 space-y-2.5">
            <label className="flex items-center justify-between gap-3 text-[13px] text-snow">
              Medição de audiência (análise)
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="size-4 accent-cyan" />
            </label>
            <label className="flex items-center justify-between gap-3 text-[13px] text-snow">
              Publicidade e remarketing
              <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} className="size-4 accent-cyan" />
            </label>
          </div>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          {custom ? (
            <button type="button" onClick={() => save(analytics, ads)} className="min-h-10 rounded-full bg-cyan px-4 text-[13px] font-bold text-ink">Salvar escolhas</button>
          ) : (
            <>
              <button type="button" onClick={() => save(true, true)} className="min-h-10 rounded-full bg-cyan px-4 text-[13px] font-bold text-ink">Aceitar</button>
              <button type="button" onClick={() => setCustom(true)} className="min-h-10 rounded-full border border-line px-4 text-[13px] font-semibold text-snow">Personalizar</button>
            </>
          )}
          <button type="button" onClick={() => save(false, false)} className="min-h-10 rounded-full px-3 text-[13px] font-semibold text-mist hover:text-snow">Recusar</button>
        </div>
      </div>
    </div>
  );
}
