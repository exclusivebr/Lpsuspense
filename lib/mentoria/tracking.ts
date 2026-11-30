/**
 * Camada de rastreamento da landing page da mentoria.
 *
 * - Tudo passa pelo window.dataLayer (Google Tag Manager).
 * - Se GA4 / Google Ads estiverem instalados direto (sem GTM), os eventos
 *   também vão pelo gtag. Meta Pixel e TikTok Pixel recebem os eventos
 *   equivalentes.
 * - Nenhum evento de compra ou de lead confirmado é disparado: clicar no
 *   WhatsApp é registrado como "whatsapp_click" (e "Contact" nos pixels).
 * - Parâmetros de origem (UTM e click IDs) só são gravados no navegador
 *   depois do consentimento.
 */

import { siteConfig } from "@/config/mentoria";

type Dict = Record<string, unknown>;
type Fn = (...args: unknown[]) => void;

type Win = Window & {
  dataLayer?: unknown[];
  gtag?: Fn;
  fbq?: Fn;
  ttq?: { track: Fn; grantConsent?: Fn; revokeConsent?: Fn; page?: Fn };
  mntConsent?: { get: () => Consent; update: (c: Partial<Consent>) => void };
};

export type Consent = { analytics: boolean; ads: boolean; decided: boolean };

const CONSENT_KEY = "mnt_consent";
const ATTR_KEY = "mnt_attribution";
export const ATTR_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "ttclid",
] as const;

const w = () => (typeof window === "undefined" ? null : (window as Win));

/* ------------------------------ Consentimento ------------------------------ */

export function readConsent(): Consent {
  if (siteConfig.consent.mode === "none") return { analytics: true, ads: true, decided: true };
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (raw) {
      const c = JSON.parse(raw) as Partial<Consent>;
      return { analytics: !!c.analytics, ads: !!c.ads, decided: true };
    }
  } catch {}
  return { analytics: false, ads: false, decided: false };
}

export function updateConsent(next: Partial<Consent>) {
  const win = w();
  if (!win) return;
  const cur = readConsent();
  const c: Consent = { analytics: next.analytics ?? cur.analytics, ads: next.ads ?? cur.ads, decided: true };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics: c.analytics, ads: c.ads, ts: Date.now() }));
  } catch {}

  const g = (v: boolean) => (v ? "granted" : "denied");
  win.gtag?.("consent", "update", {
    analytics_storage: g(c.analytics),
    ad_storage: g(c.ads),
    ad_user_data: g(c.ads),
    ad_personalization: g(c.ads),
  });
  win.fbq?.("consent", c.ads ? "grant" : "revoke");
  if (c.ads) win.ttq?.grantConsent?.();
  else win.ttq?.revokeConsent?.();

  pushDataLayer({ event: "consent_update", consent_analytics: c.analytics, consent_ads: c.ads });
  if (c.analytics || c.ads) persistAttribution();
  win.dispatchEvent(new CustomEvent("mnt:consent", { detail: c }));
}

/** Expõe a API para ferramentas externas de consentimento (CMP). */
export function exposeConsentApi() {
  const win = w();
  if (!win) return;
  win.mntConsent = { get: readConsent, update: updateConsent };
}

/* ------------------------------- Atribuição -------------------------------- */

let memoryAttribution: Dict | null = null;

function fromUrl(): Dict {
  const out: Dict = {};
  try {
    const p = new URLSearchParams(window.location.search);
    for (const k of ATTR_PARAMS) {
      const v = p.get(k);
      if (v) out[k] = v.slice(0, 200);
    }
  } catch {}
  return out;
}

export function getAttribution(): Dict {
  if (!w()) return {};
  if (memoryAttribution) return memoryAttribution;
  const current = fromUrl();
  let stored: Dict = {};
  const c = readConsent();
  if (c.analytics || c.ads) {
    try {
      stored = JSON.parse(localStorage.getItem(ATTR_KEY) || "{}");
    } catch {}
  }
  // Os parâmetros da visita atual têm prioridade sobre os guardados.
  memoryAttribution = Object.keys(current).length ? current : stored;
  if (c.analytics || c.ads) persistAttribution();
  return memoryAttribution;
}

function persistAttribution() {
  const a = memoryAttribution ?? fromUrl();
  if (!Object.keys(a).length) return;
  try {
    localStorage.setItem(ATTR_KEY, JSON.stringify(a));
  } catch {}
}

/* --------------------------------- Eventos --------------------------------- */

export function pushDataLayer(data: Dict) {
  const win = w();
  if (!win) return;
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push(data);
}

const usesGtagDirectly = () => !siteConfig.tracking.gtmId && !!(siteConfig.tracking.ga4Id || siteConfig.tracking.googleAdsId);

/** Evento genérico: dataLayer + gtag (sem GTM) + pixels (custom). */
export function trackEvent(name: string, params: Dict = {}, opts: { pixels?: boolean } = {}) {
  const win = w();
  if (!win) return;
  const payload = { ...getAttribution(), ...params, page_path: window.location.pathname };
  pushDataLayer({ event: name, ...payload });
  if (usesGtagDirectly()) win.gtag?.("event", name, payload);
  if (opts.pixels) {
    win.fbq?.("trackCustom", name, params);
    win.ttq?.track?.(name, params);
  }
}

export function trackWhatsappClick(section: string, label: string) {
  const win = w();
  if (!win) return;
  const params = { click_section: section, click_label: label, destination: "whatsapp" };
  trackEvent("whatsapp_click", params);
  // Pixels: "Contact" = a pessoa iniciou um contato. Não é Lead nem compra.
  win.fbq?.("track", "Contact", { content_name: "Mentoria Marcha no Tráfego", content_category: section });
  win.fbq?.("trackCustom", "whatsapp_click", params);
  win.ttq?.track?.("Contact", { content_name: "Mentoria Marcha no Tráfego", content_category: section });
  const { googleAdsId, googleAdsWhatsappLabel } = siteConfig.tracking;
  if (googleAdsId && googleAdsWhatsappLabel) {
    win.gtag?.("event", "conversion", { send_to: `${googleAdsId}/${googleAdsWhatsappLabel}` });
  }
}

export function trackInstagramClick(section: string) {
  trackEvent("instagram_click", { click_section: section, destination: "instagram" }, { pixels: true });
}

export function trackFaq(question: string, action: "open" | "close") {
  trackEvent("faq_interaction", { faq_question: question, faq_action: action });
}

export function trackScrollDepth(percent: number) {
  trackEvent("scroll_depth", { scroll_percent: percent });
}

export function trackPageView() {
  trackEvent("mentoria_page_view", { page_title: document.title });
}

/* ------------------------- Script de inicialização ------------------------- */

/**
 * Código executado no carregamento: define o consentimento padrão (negado até
 * a pessoa aceitar, conforme a LGPD) e carrega somente as ferramentas cujos
 * IDs estão configurados.
 */
export function bootstrapScript() {
  const t = siteConfig.tracking;
  const mode = siteConfig.consent.mode;
  return `(function(){
var w=window,d=document;w.dataLayer=w.dataLayer||[];
function gtag(){w.dataLayer.push(arguments);} w.gtag=w.gtag||gtag;
var c={analytics:false,ads:false};
try{var s=localStorage.getItem(${JSON.stringify(CONSENT_KEY)});if(s){var p=JSON.parse(s);c.analytics=!!p.analytics;c.ads=!!p.ads;}}catch(e){}
if(${JSON.stringify(mode)}==="none"){c.analytics=true;c.ads=true;}
function g(v){return v?"granted":"denied";}
w.gtag("consent","default",{analytics_storage:g(c.analytics),ad_storage:g(c.ads),ad_user_data:g(c.ads),ad_personalization:g(c.ads),functionality_storage:"granted",security_storage:"granted",wait_for_update:500});
w.gtag("set","ads_data_redaction",true);
function load(src){var e=d.createElement("script");e.async=true;e.src=src;d.head.appendChild(e);}
var GTM=${JSON.stringify(t.gtmId)},GA=${JSON.stringify(t.ga4Id)},AW=${JSON.stringify(t.googleAdsId)},FB=${JSON.stringify(t.metaPixelId)},TT=${JSON.stringify(t.tiktokPixelId)};
if(GTM){w.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});load("https://www.googletagmanager.com/gtm.js?id="+encodeURIComponent(GTM));}
if(!GTM&&(GA||AW)){load("https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(GA||AW));w.gtag("js",new Date());if(GA)w.gtag("config",GA);if(AW)w.gtag("config",AW);}
if(FB){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(w,d,"script","https://connect.facebook.net/en_US/fbevents.js");
if(!c.ads)w.fbq("consent","revoke");w.fbq("init",FB);w.fbq("track","PageView");}
if(TT){!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=r;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
if(!c.ads)ttq.holdConsent();ttq.load(TT);ttq.page();}(w,d,"ttq");}
})();`;
}
