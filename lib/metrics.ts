import type { Lead } from "@/lib/db";
import type { InsightRow } from "@/lib/meta";
import type { Sale } from "@/lib/sales";
import { looksLikeMeta, parseOrigin, type Origin, type Tracking } from "@/lib/tracking";

export type Level = "campaign" | "adset" | "ad";

export type MetricRow = {
  key: string;
  nome: string;
  pai?: string; // campanha (para conjunto/anúncio)
  conta?: string;
  gasto: number;
  impressoes: number;
  cliques: number;
  leads: number;
  vendas: number;
  faturamento: number;
  reembolsos: number;
};

export type Totals = Omit<MetricRow, "key" | "nome" | "pai" | "conta">;

const TZ = "America/Sao_Paulo";
const dayFmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });

/** Data AAAA-MM-DD no fuso de São Paulo. */
export const dayOf = (d: Date | string | number) => dayFmt.format(new Date(d));

export function addDays(day: string, n: number) {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export const UNKNOWN_META = "__meta_sem_id";
export const ORGANIC = "__organico";

const empty = (key: string, nome: string): MetricRow => ({
  key,
  nome,
  gasto: 0,
  impressoes: 0,
  cliques: 0,
  leads: 0,
  vendas: 0,
  faturamento: 0,
  reembolsos: 0,
});

type Index = {
  byAd: Map<string, InsightRow>;
  byAdset: Map<string, InsightRow>;
  byCampaign: Map<string, InsightRow>;
  byName: Map<string, InsightRow>; // nome de campanha / conjunto / anúncio (minúsculo)
};

function buildIndex(rows: InsightRow[]): Index {
  const idx: Index = { byAd: new Map(), byAdset: new Map(), byCampaign: new Map(), byName: new Map() };
  for (const r of rows) {
    idx.byAd.set(r.adId, r);
    idx.byAdset.set(r.adsetId, r);
    idx.byCampaign.set(r.campaignId, r);
    idx.byName.set(`ad:${r.adName.toLowerCase()}`, r);
    idx.byName.set(`adset:${r.adsetName.toLowerCase()}`, r);
    idx.byName.set(`campaign:${r.campaignName.toLowerCase()}`, r);
  }
  return idx;
}

/** Linha de referência (para saber conta e nomes) que melhor corresponde à origem. */
function matchRow(o: Origin, idx: Index): InsightRow | undefined {
  return (
    (o.ad.id && idx.byAd.get(o.ad.id)) ||
    (o.adset.id && idx.byAdset.get(o.adset.id)) ||
    (o.campaign.id && idx.byCampaign.get(o.campaign.id)) ||
    (o.ad.name && idx.byName.get(`ad:${o.ad.name.toLowerCase()}`)) ||
    (o.adset.name && idx.byName.get(`adset:${o.adset.name.toLowerCase()}`)) ||
    (o.campaign.name && idx.byName.get(`campaign:${o.campaign.name.toLowerCase()}`)) ||
    undefined
  );
}

function keyFor(level: Level, r: InsightRow) {
  return level === "campaign" ? r.campaignId : level === "adset" ? r.adsetId : r.adId;
}

function describe(level: Level, r: InsightRow) {
  if (level === "campaign") return { nome: r.campaignName, conta: r.accountName };
  if (level === "adset") return { nome: r.adsetName, pai: r.campaignName, conta: r.accountName };
  return { nome: r.adName, pai: `${r.campaignName} › ${r.adsetName}`, conta: r.accountName };
}

/** Agrupa pela origem que veio só nas UTMs (anúncio sem gasto no período ou de conta não conectada). */
function fromUtmOnly(level: Level, o: Origin): { key: string; nome: string; pai?: string } | null {
  const ref = level === "campaign" ? o.campaign : level === "adset" ? o.adset : o.ad;
  const id = ref.id ?? (ref.name ? `nome:${ref.name.toLowerCase()}` : undefined);
  if (!id) return null;
  return { key: id, nome: ref.name ?? `ID ${ref.id}`, pai: level === "campaign" ? undefined : o.campaign.name };
}

export type Report = {
  rows: MetricRow[];
  totals: Totals;
  porConta: MetricRow[];
  leadsNoPeriodo: number;
  vendasNoPeriodo: number;
};

export function buildReport(opts: {
  level: Level;
  insights: InsightRow[];
  leads: Lead[];
  sales: Sale[];
  since: string;
  until: string;
  /** Com uma conta escolhida, leads/vendas de fora dela não entram. */
  accountFilter?: string;
}): Report {
  const { level, insights, since, until, accountFilter } = opts;
  const idx = buildIndex(insights);
  const groups = new Map<string, MetricRow>();
  const accounts = new Map<string, MetricRow>();

  const group = (key: string, init: () => MetricRow) => {
    let g = groups.get(key);
    if (!g) groups.set(key, (g = init()));
    return g;
  };
  const accountRow = (name: string) => {
    let a = accounts.get(name);
    if (!a) accounts.set(name, (a = empty(name, name)));
    return a;
  };

  for (const r of insights) {
    const g = group(keyFor(level, r), () => ({ ...empty(keyFor(level, r), ""), ...describe(level, r) }));
    g.gasto += r.spend;
    g.impressoes += r.impressions;
    g.cliques += r.clicks;
    const a = accountRow(r.accountName);
    a.gasto += r.spend;
    a.impressoes += r.impressions;
    a.cliques += r.clicks;
  }

  /** Descobre em qual linha um lead/venda entra. null = fora do filtro de conta. */
  const place = (t?: Tracking): { row: MetricRow; conta?: string } | null => {
    const o = parseOrigin(t);
    const ref = matchRow(o, idx);
    if (ref) {
      return { row: group(keyFor(level, ref), () => ({ ...empty(keyFor(level, ref), ""), ...describe(level, ref) })), conta: ref.accountName };
    }
    if (accountFilter) return null; // não dá para saber se é desta conta
    const u = fromUtmOnly(level, o);
    if (u) return { row: group(u.key, () => ({ ...empty(u.key, u.nome), pai: u.pai })) };
    if (looksLikeMeta(t)) return { row: group(UNKNOWN_META, () => empty(UNKNOWN_META, "Meta Ads (anúncio não identificado)")) };
    return { row: group(ORGANIC, () => empty(ORGANIC, "Orgânico / sem UTM")) };
  };

  const inRange = (iso: string) => {
    const d = dayOf(iso);
    return d >= since && d <= until;
  };

  // Leads do período
  let leadsNoPeriodo = 0;
  for (const l of opts.leads) {
    if (!inRange(l.createdAt)) continue;
    const p = place(l.utm);
    if (!p) continue;
    leadsNoPeriodo++;
    p.row.leads++;
    if (p.conta) accountRow(p.conta).leads++;
  }

  // Vendas do período. Sem UTM na venda, usa a origem do lead com o mesmo e-mail.
  const leadByEmail = new Map<string, Lead>();
  for (const l of [...opts.leads].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    if (l.utm) leadByEmail.set(l.email.toLowerCase(), l);
  }
  let vendasNoPeriodo = 0;
  for (const s of opts.sales) {
    if (s.status === "pendente" || !inRange(s.createdAt)) continue;
    const hasOrigin = s.utm && (s.utm.utm_campaign || s.utm.utm_content || s.utm.src);
    const t = hasOrigin ? s.utm : (s.email && leadByEmail.get(s.email)?.utm) || s.utm;
    const p = place(t);
    if (!p) continue;
    const a = p.conta ? accountRow(p.conta) : undefined;
    if (s.status === "aprovada") {
      vendasNoPeriodo++;
      p.row.vendas++;
      p.row.faturamento += s.valor;
      if (a) {
        a.vendas++;
        a.faturamento += s.valor;
      }
    } else {
      p.row.reembolsos++;
      if (a) a.reembolsos++;
    }
  }

  const rows = [...groups.values()].sort(
    (a, b) => b.gasto - a.gasto || b.faturamento - a.faturamento || b.leads - a.leads,
  );
  const totals = rows.reduce<Totals>(
    (t, r) => ({
      gasto: t.gasto + r.gasto,
      impressoes: t.impressoes + r.impressoes,
      cliques: t.cliques + r.cliques,
      leads: t.leads + r.leads,
      vendas: t.vendas + r.vendas,
      faturamento: t.faturamento + r.faturamento,
      reembolsos: t.reembolsos + r.reembolsos,
    }),
    { gasto: 0, impressoes: 0, cliques: 0, leads: 0, vendas: 0, faturamento: 0, reembolsos: 0 },
  );

  return {
    rows,
    totals,
    porConta: [...accounts.values()].sort((a, b) => b.gasto - a.gasto),
    leadsNoPeriodo,
    vendasNoPeriodo,
  };
}
