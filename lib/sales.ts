import { createHash } from "node:crypto";
import { getDoc, getItem, listItems, putItem, setDoc } from "@/lib/store";
import { cleanTracking, type Tracking } from "@/lib/tracking";

export type SaleStatus = "aprovada" | "reembolsada" | "pendente";

export type Sale = {
  id: string;
  plataforma: string;
  status: SaleStatus;
  valor: number; // em reais
  email?: string;
  nome?: string;
  produto?: string;
  utm?: Tracking;
  createdAt: string; // quando a venda chegou pela primeira vez
  updatedAt: string;
};

const COLLECTION = "vendas";
const LOG_KEY = "webhook-log";

/** Segredo que vai na URL do webhook. Usa WEBHOOK_SECRET ou é derivado da senha do admin. */
export function webhookSecret() {
  const base = process.env.WEBHOOK_SECRET || process.env.ADMIN_PASSWORD;
  if (!base) return "";
  if (process.env.WEBHOOK_SECRET) return process.env.WEBHOOK_SECRET;
  return createHash("sha256").update(`webhook::${base}`).digest("hex").slice(0, 24);
}

/* ---------------- leitura "tolerante" do payload ---------------- */

type Json = Record<string, unknown>;

/** Procura (da superfície para o fundo) o primeiro campo com um destes nomes que tenha valor simples. */
function find(obj: unknown, names: string[]): string | undefined {
  const wanted = names.map((n) => n.toLowerCase());
  let level: unknown[] = [obj];
  for (let depth = 0; depth < 6 && level.length; depth++) {
    const next: unknown[] = [];
    for (const name of wanted) {
      for (const node of level) {
        if (!node || typeof node !== "object" || Array.isArray(node)) continue;
        for (const [k, v] of Object.entries(node as Json)) {
          if (k.toLowerCase() !== name) continue;
          if (typeof v === "string" && v.trim()) return v.trim();
          if (typeof v === "number" && Number.isFinite(v)) return String(v);
        }
      }
    }
    for (const node of level) {
      if (node && typeof node === "object") next.push(...Object.values(node as Json).filter((v) => v && typeof v === "object"));
    }
    level = next;
  }
  return undefined;
}

/** Lê um caminho exato, ex.: at(p, "data.buyer.name"). */
function at(obj: unknown, path: string): string | undefined {
  let cur: unknown = obj;
  for (const k of path.split(".")) {
    if (!cur || typeof cur !== "object") return undefined;
    cur = (cur as Json)[k];
  }
  if (typeof cur === "string" && cur.trim()) return cur.trim();
  if (typeof cur === "number" && Number.isFinite(cur)) return String(cur);
  return undefined;
}

const first = (obj: unknown, paths: string[]) => paths.map((x) => at(obj, x)).find(Boolean);

function toNumber(v?: string): number | undefined {
  if (!v) return undefined;
  let s = v.replace(/[^\d.,-]/g, "");
  if (s.includes(",") && s.lastIndexOf(",") > s.lastIndexOf(".")) s = s.replace(/\./g, "").replace(",", ".");
  else s = s.replace(/,/g, "");
  const n = Number(s);
  return Number.isFinite(n) ? n : undefined;
}

function mapStatus(text: string): SaleStatus | null {
  const t = text.toLowerCase();
  if (/refund|reembols|chargeback|estorn|cancel|dispute|protest/.test(t)) return "reembolsada";
  if (/approv|aprovad|paid|pago|complete|conclu|confirm|succe|order_approved|invoice_paid|sale_approved/.test(t)) return "aprovada";
  if (/wait|pend|aguard|billet|boleto|pix_gerado|created|abandon|expired|recus|refus|declin/.test(t)) return "pendente";
  return null;
}

/** Converte o JSON do webhook (Hotmart, Kiwify, Eduzz, Monetizze, Ticto, Perfect Pay, genérico…) numa venda. */
export function normalizeSale(payload: unknown, plataformaHint?: string): Omit<Sale, "createdAt" | "updatedAt"> | null {
  if (!payload || typeof payload !== "object") return null;
  const p = payload as Json;

  const plataforma =
    plataformaHint ||
    (find(p, ["hottok"]) || (typeof p.event === "string" && p.event.startsWith("PURCHASE_")) ? "hotmart" : "") ||
    (p.order_status !== undefined || p.Commissions ? "kiwify" : "") ||
    (find(p, ["trans_cod", "edz_fat_cod"]) ? "eduzz" : "") ||
    "webhook";

  const tx = find(p, [
    "transaction",
    "transaction_id",
    "order_id",
    "trans_cod",
    "edz_fat_cod",
    "invoice_id",
    "sale_id",
    "codigo_venda",
    "order_code",
    "code",
    "id",
  ]);
  if (!tx) return null;

  const statusText = [
    find(p, ["order_status", "trans_status", "edz_fat_status", "status", "sale_status", "venda_status"]),
    typeof p.event === "string" ? p.event : find(p, ["event", "webhook_event_type", "type"]),
  ]
    .filter(Boolean)
    .join(" ");
  const status = mapStatus(statusText) ?? "pendente";

  // Kiwify manda o valor em centavos em Commissions.charge_amount.
  const commissions = p.Commissions as Json | undefined;
  let valor: number | undefined;
  if (commissions && commissions.charge_amount != null) valor = (toNumber(String(commissions.charge_amount)) ?? 0) / 100;
  valor ??= toNumber(
    find(p, [
      "full_price",
      "charge_amount",
      "trans_value",
      "edz_fat_valor",
      "total_value",
      "order_value",
      "amount",
      "total",
      "valor",
      "value",
      "price",
    ]),
  );

  const email = find(p, ["email", "customer_email", "buyer_email", "cus_email", "edz_cli_email", "client_email"])?.toLowerCase();
  const nome =
    first(p, ["data.buyer.name", "Customer.full_name", "buyer.name", "customer.name", "data.customer.name"]) ??
    find(p, ["full_name", "customer_name", "buyer_name", "cus_name", "nome"]);
  const produto =
    first(p, ["data.product.name", "Product.product_name", "product.name", "data.product.title", "data.items.0.name"]) ??
    find(p, ["product_name", "produto", "offer_name", "product_title", "edz_cnt_titulo"]);

  const utm = cleanTracking({
    utm_source: find(p, ["utm_source"]),
    utm_medium: find(p, ["utm_medium"]),
    utm_campaign: find(p, ["utm_campaign"]),
    utm_content: find(p, ["utm_content"]),
    utm_term: find(p, ["utm_term"]),
    src: find(p, ["src"]),
    sck: find(p, ["sck"]),
  });

  return {
    id: `${plataforma}-${tx}`,
    plataforma,
    status,
    valor: Math.round((valor ?? 0) * 100) / 100,
    email,
    nome,
    produto,
    utm,
  };
}

/* ---------------- gravação ---------------- */

export async function upsertSale(data: Omit<Sale, "createdAt" | "updatedAt">) {
  const now = new Date().toISOString();
  const prev = await getItem<Sale>(COLLECTION, data.id);
  const sale: Sale = {
    ...prev,
    ...data,
    // Um evento "pendente" atrasado não desfaz uma venda já aprovada/reembolsada.
    status: data.status === "pendente" && prev && prev.status !== "pendente" ? prev.status : data.status,
    // Reembolso às vezes chega sem valor/UTM: mantém o que já tinha.
    valor: data.valor || prev?.valor || 0,
    utm: data.utm ?? prev?.utm,
    email: data.email ?? prev?.email,
    nome: data.nome ?? prev?.nome,
    produto: data.produto ?? prev?.produto,
    createdAt: prev?.createdAt ?? now,
    updatedAt: now,
  };
  await putItem(COLLECTION, sale.id, sale);
  return sale;
}

export async function listSales() {
  const all = await listItems<Sale>(COLLECTION);
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export type WebhookLog = { at: string; ok: boolean; resumo: string; corpo: string };

export async function logWebhook(entry: WebhookLog) {
  const prev = (await getDoc<WebhookLog[]>(LOG_KEY)) ?? [];
  await setDoc(LOG_KEY, [entry, ...prev].slice(0, 15));
}

export async function listWebhookLog() {
  return (await getDoc<WebhookLog[]>(LOG_KEY)) ?? [];
}
