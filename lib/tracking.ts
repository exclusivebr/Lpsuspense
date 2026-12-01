/**
 * Rastreamento de origem (UTMs). Usado no navegador e no servidor.
 *
 * Padrão de parâmetros para colar nos anúncios do Meta (Parâmetros de URL):
 * o nome e o ID vão juntos, separados por "|", nos campos utm_ que todo checkout repassa.
 */
export const META_URL_PARAMS =
  "utm_source=FB&utm_campaign={{campaign.name}}|{{campaign.id}}&utm_medium={{adset.name}}|{{adset.id}}&utm_content={{ad.name}}|{{ad.id}}&utm_term={{placement}}";

/** Parâmetros guardados quando a pessoa chega pelo anúncio. */
export const TRACK_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "campaign_id",
  "adset_id",
  "ad_id",
  "src",
  "sck",
  "fbclid",
] as const;

export type Tracking = Partial<Record<(typeof TRACK_KEYS)[number], string>>;

export function cleanTracking(input: unknown): Tracking | undefined {
  if (!input || typeof input !== "object") return undefined;
  const raw = input as Record<string, unknown>;
  const out: Tracking = {};
  for (const k of TRACK_KEYS) {
    const v = raw[k];
    if (typeof v === "string" && v.trim()) out[k] = v.trim().slice(0, k === "fbclid" ? 500 : 200);
  }
  return Object.keys(out).length ? out : undefined;
}

export type Ref = { id?: string; name?: string };
export type Origin = { campaign: Ref; adset: Ref; ad: Ref; source?: string };

const isId = (v?: string) => !!v && /^\d{6,}$/.test(v);

/** "Nome da campanha|1202..." → { name, id }. Também aceita só o ID ou só o nome. */
function splitRef(value?: string, explicitId?: string): Ref {
  const out: Ref = {};
  if (value) {
    const i = value.lastIndexOf("|");
    if (i >= 0) {
      const name = value.slice(0, i).trim();
      const id = value.slice(i + 1).trim();
      if (name) out.name = name;
      if (isId(id)) out.id = id;
    } else if (isId(value)) {
      out.id = value;
    } else if (!value.includes("{{")) {
      out.name = value.trim();
    }
  }
  if (isId(explicitId)) out.id = explicitId;
  return out;
}

/** Extrai campanha / conjunto / anúncio a partir das UTMs. */
export function parseOrigin(t?: Tracking): Origin {
  t ??= {};
  return {
    source: t.utm_source,
    campaign: splitRef(t.utm_campaign, t.campaign_id ?? t.utm_id),
    adset: splitRef(t.utm_medium, t.adset_id),
    ad: splitRef(t.utm_content, t.ad_id ?? (isId(t.src) ? t.src : undefined)),
  };
}

export function looksLikeMeta(t?: Tracking) {
  if (!t) return false;
  const s = (t.utm_source ?? "").toLowerCase();
  return !!t.fbclid || ["fb", "facebook", "ig", "instagram", "meta"].some((x) => s.includes(x));
}
