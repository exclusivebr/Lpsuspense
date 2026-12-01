"use client";

import { useEffect } from "react";
import { TRACK_KEYS, type Tracking as TrackingData } from "@/lib/tracking";

const STORE_KEY = "mt_trk";
const MAX_AGE_DAYS = 30;

// Domínios de checkout: links para eles recebem as UTMs automaticamente.
const CHECKOUT_HOSTS = [
  "hotmart.com",
  "kiwify.com.br",
  "kiwify.app",
  "eduzz.com",
  "monetizze.com.br",
  "perfectpay.com.br",
  "ticto.app",
  "greenn.com.br",
  "pagar.me",
  "yampi.com.br",
  "cartpanda.com",
];

function fromUrl(): TrackingData {
  const q = new URLSearchParams(window.location.search);
  const out: TrackingData = {};
  for (const k of TRACK_KEYS) {
    const v = q.get(k);
    if (v) out[k] = v;
  }
  return out;
}

/** UTMs da visita atual ou, se não houver, as da última visita que veio de anúncio (até 30 dias). */
export function readTracking(): TrackingData {
  const current = fromUrl();
  if (Object.keys(current).length) return current;
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null") as { at: number; t: TrackingData } | null;
    if (saved && Date.now() - saved.at < MAX_AGE_DAYS * 86_400_000) return saved.t;
  } catch {}
  return {};
}

function decorate(a: HTMLAnchorElement, t: TrackingData) {
  let url: URL;
  try {
    url = new URL(a.href);
  } catch {
    return;
  }
  const isCheckout = a.hasAttribute("data-checkout") || CHECKOUT_HOSTS.some((h) => url.hostname.endsWith(h));
  if (!isCheckout) return;
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
    if (t[k] && !url.searchParams.has(k)) url.searchParams.set(k, t[k]!);
  }
  // Hotmart só devolve "src"/"sck" no webhook: manda o ID do anúncio no src.
  const adId = t.ad_id ?? t.utm_content?.split("|").pop();
  if (adId && /^\d{6,}$/.test(adId) && !url.searchParams.has("src")) url.searchParams.set("src", adId);
  a.href = url.toString();
}

/** Guarda as UTMs da visita e repassa para os links de checkout. */
export default function Tracking() {
  useEffect(() => {
    const current = fromUrl();
    if (Object.keys(current).length) {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({ at: Date.now(), t: current }));
      } catch {}
    }
    const t = readTracking();
    if (!Object.keys(t).length) return;
    document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => decorate(a, t));
  }, []);
  return null;
}
