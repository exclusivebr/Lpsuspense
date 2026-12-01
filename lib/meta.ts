import { getDoc, setDoc } from "@/lib/store";

/**
 * Integração com a Marketing API do Meta.
 * Cada "conexão" é um perfil do Facebook (com o token dele) e as contas de anúncio que ele enxerga.
 */

const VERSION = process.env.META_GRAPH_VERSION || "v23.0";
const GRAPH = `https://graph.facebook.com/${VERSION}`;
const KEY = "meta-conexoes";

export type AdAccount = { id: string; nome: string; moeda: string; ativa: boolean };
export type Connection = {
  id: string; // id do usuário no Facebook
  nome: string;
  token: string;
  expiraEm?: string; // ISO; undefined = não expira
  conectadoEm: string;
  contas: AdAccount[];
};

export const appConfigured = () => !!(process.env.META_APP_ID && process.env.META_APP_SECRET);

async function graph<T>(path: string, params: Record<string, string>): Promise<T> {
  const url = new URL(path.startsWith("http") ? path : `${GRAPH}/${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(20000) });
  const json = (await res.json().catch(() => ({}))) as { error?: { message?: string; code?: number } } & T;
  if (!res.ok || json.error) {
    const msg = json.error?.message ?? `Erro ${res.status}`;
    const expired = json.error?.code === 190;
    throw new Error(expired ? `Token expirado ou inválido — reconecte este perfil. (${msg})` : msg);
  }
  return json;
}

/* ---------------- login com Facebook / tokens ---------------- */

export function oauthUrl(redirectUri: string, state: string) {
  const u = new URL(`https://www.facebook.com/${VERSION}/dialog/oauth`);
  u.searchParams.set("client_id", process.env.META_APP_ID ?? "");
  u.searchParams.set("redirect_uri", redirectUri);
  u.searchParams.set("state", state);
  u.searchParams.set("scope", "ads_read");
  u.searchParams.set("auth_type", "rerequest");
  return u.toString();
}

export async function exchangeCode(code: string, redirectUri: string) {
  const r = await graph<{ access_token: string; expires_in?: number }>("oauth/access_token", {
    client_id: process.env.META_APP_ID ?? "",
    client_secret: process.env.META_APP_SECRET ?? "",
    redirect_uri: redirectUri,
    code,
  });
  return r.access_token;
}

/** Troca um token curto (1–2h) por um de ~60 dias. Sem app configurado, devolve o mesmo token. */
export async function toLongLived(token: string): Promise<{ token: string; expiraEm?: string }> {
  if (!appConfigured()) return { token };
  try {
    const r = await graph<{ access_token: string; expires_in?: number }>("oauth/access_token", {
      grant_type: "fb_exchange_token",
      client_id: process.env.META_APP_ID ?? "",
      client_secret: process.env.META_APP_SECRET ?? "",
      fb_exchange_token: token,
    });
    return {
      token: r.access_token,
      expiraEm: r.expires_in ? new Date(Date.now() + r.expires_in * 1000).toISOString() : undefined,
    };
  } catch {
    return { token };
  }
}

async function tokenExpiry(token: string): Promise<string | undefined> {
  if (!appConfigured()) return undefined;
  try {
    const r = await graph<{ data: { expires_at?: number; data_access_expires_at?: number } }>("debug_token", {
      input_token: token,
      access_token: `${process.env.META_APP_ID}|${process.env.META_APP_SECRET}`,
    });
    return r.data.expires_at ? new Date(r.data.expires_at * 1000).toISOString() : undefined;
  } catch {
    return undefined;
  }
}

/* ---------------- conexões salvas ---------------- */

export async function listConnections() {
  return (await getDoc<Connection[]>(KEY)) ?? [];
}

async function saveConnections(list: Connection[]) {
  await setDoc(KEY, list);
}

async function fetchAccounts(token: string): Promise<Omit<AdAccount, "ativa">[]> {
  const out: Omit<AdAccount, "ativa">[] = [];
  let next: string | undefined = "me/adaccounts";
  let params: Record<string, string> = { fields: "account_id,name,currency", limit: "200", access_token: token };
  while (next) {
    const r: { data: { id: string; name: string; currency: string }[]; paging?: { next?: string } } = await graph(next, params);
    out.push(...r.data.map((a) => ({ id: a.id, nome: a.name, moeda: a.currency })));
    next = r.paging?.next;
    params = {};
  }
  return out;
}

/** Conecta (ou reconecta) um perfil a partir de um token. Mantém as escolhas de contas ativas. */
export async function connectWithToken(rawToken: string, expiraEm?: string) {
  const long = expiraEm ? { token: rawToken, expiraEm } : await toLongLived(rawToken.trim());
  const me = await graph<{ id: string; name: string }>("me", { fields: "id,name", access_token: long.token });
  const contas = await fetchAccounts(long.token);
  const list = await listConnections();
  const prev = list.find((c) => c.id === me.id);
  const conn: Connection = {
    id: me.id,
    nome: me.name,
    token: long.token,
    expiraEm: long.expiraEm ?? (await tokenExpiry(long.token)),
    conectadoEm: new Date().toISOString(),
    contas: contas.map((a) => ({ ...a, ativa: prev?.contas.find((p) => p.id === a.id)?.ativa ?? true })),
  };
  await saveConnections([conn, ...list.filter((c) => c.id !== me.id)]);
  return conn;
}

export async function removeConnection(id: string) {
  await saveConnections((await listConnections()).filter((c) => c.id !== id));
}

export async function setAccountActive(accountId: string, ativa: boolean) {
  const list = await listConnections();
  for (const c of list) for (const a of c.contas) if (a.id === accountId) a.ativa = ativa;
  await saveConnections(list);
}

export async function refreshAccounts(connId: string) {
  const conn = (await listConnections()).find((c) => c.id === connId);
  if (conn) await connectWithToken(conn.token, conn.expiraEm ?? "");
}

/* ---------------- gastos (insights) ---------------- */

export type InsightRow = {
  accountId: string;
  accountName: string;
  currency: string;
  campaignId: string;
  campaignName: string;
  adsetId: string;
  adsetName: string;
  adId: string;
  adName: string;
  spend: number;
  impressions: number;
  clicks: number; // cliques no link
};

const cache = new Map<string, { at: number; rows: InsightRow[] }>();
const CACHE_MS = 5 * 60_000;

/** Gasto por anúncio no período (datas AAAA-MM-DD, no fuso da conta). */
export async function fetchInsights(conn: Connection, acc: AdAccount, since: string, until: string, fresh = false) {
  const key = `${acc.id}:${since}:${until}`;
  const hit = cache.get(key);
  if (!fresh && hit && Date.now() - hit.at < CACHE_MS) return hit.rows;

  const rows: InsightRow[] = [];
  let next: string | undefined = `${acc.id}/insights`;
  let params: Record<string, string> = {
    level: "ad",
    fields: "campaign_id,campaign_name,adset_id,adset_name,ad_id,ad_name,spend,impressions,inline_link_clicks",
    time_range: JSON.stringify({ since, until }),
    limit: "500",
    access_token: conn.token,
  };
  while (next) {
    const r: { data: Record<string, string>[]; paging?: { next?: string } } = await graph(next, params);
    for (const d of r.data) {
      rows.push({
        accountId: acc.id,
        accountName: acc.nome,
        currency: acc.moeda,
        campaignId: d.campaign_id,
        campaignName: d.campaign_name,
        adsetId: d.adset_id,
        adsetName: d.adset_name,
        adId: d.ad_id,
        adName: d.ad_name,
        spend: Number(d.spend ?? 0),
        impressions: Number(d.impressions ?? 0),
        clicks: Number(d.inline_link_clicks ?? 0),
      });
    }
    next = r.paging?.next;
    params = {};
  }
  cache.set(key, { at: Date.now(), rows });
  return rows;
}
