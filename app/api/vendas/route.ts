import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { logWebhook, normalizeSale, upsertSale, webhookSecret } from "@/lib/sales";

export const runtime = "nodejs";

function sameSecret(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

async function readBody(req: Request): Promise<unknown> {
  const type = req.headers.get("content-type") ?? "";
  const text = await req.text();
  if (type.includes("application/x-www-form-urlencoded")) {
    return Object.fromEntries(new URLSearchParams(text));
  }
  try {
    return JSON.parse(text);
  } catch {
    return Object.fromEntries(new URLSearchParams(text));
  }
}

/**
 * Webhook de vendas: cole na plataforma de checkout a URL
 *   https://SEU-DOMINIO/api/vendas?key=SEGREDO&p=NOME_DA_PLATAFORMA
 * (a URL completa aparece em /admin/metricas/config).
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  const secret = webhookSecret();
  const key = url.searchParams.get("key") ?? "";
  if (!secret || !sameSecret(key, secret)) {
    return NextResponse.json({ ok: false, error: "Chave inválida." }, { status: 401 });
  }

  const body = await readBody(req);
  const hint = url.searchParams.get("p")?.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30) || undefined;
  const corpo = JSON.stringify(body).slice(0, 3000);
  const at = new Date().toISOString();

  const data = normalizeSale(body, hint);
  if (!data) {
    await logWebhook({ at, ok: false, resumo: "Não encontrei o código da venda no JSON", corpo }).catch(() => {});
    // 200 para a plataforma não ficar reenviando um evento que não é venda (ex.: teste de conexão).
    return NextResponse.json({ ok: true, ignored: true });
  }

  try {
    const sale = await upsertSale(data);
    const valor = sale.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    await logWebhook({
      at,
      ok: true,
      resumo: `${sale.plataforma} · ${sale.status} · ${valor} · ${sale.email ?? "sem e-mail"}${sale.utm ? " · com UTM" : ""}`,
      corpo,
    }).catch(() => {});
    return NextResponse.json({ ok: true, id: sale.id, status: sale.status });
  } catch (err) {
    console.error("[vendas] erro ao salvar", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
