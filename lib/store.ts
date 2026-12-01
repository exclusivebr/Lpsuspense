import { Redis } from "@upstash/redis";
import { put, list, get, del } from "@vercel/blob";

/**
 * Armazenamento genérico (Upstash Redis ou Vercel Blob privado), usado pelas métricas:
 * - "docs": um valor JSON por chave (ex.: conexões do Meta, log de webhooks)
 * - "coleções": vários itens com id (ex.: vendas). Salvar o mesmo id sobrescreve.
 */

const PREFIX = "marcha";

function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

function hasBlob() {
  return !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

// Fallback em memória só para desenvolvimento local.
const g = globalThis as unknown as { __memStore?: Map<string, string> };
const memory = (g.__memStore ??= new Map());

function guardProd() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Banco de dados não configurado (Vercel Blob ou Upstash Redis).");
  }
}

async function blobReadText(pathname: string): Promise<string | null> {
  const res = await get(pathname, { access: "private", useCache: false }).catch(() => null);
  if (!res || !res.stream) return null;
  return new Response(res.stream).text();
}

async function blobWrite(pathname: string, value: unknown) {
  await put(pathname, JSON.stringify(value), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

async function blobListAll(prefix: string) {
  const out: string[] = [];
  let cursor: string | undefined;
  do {
    const res = await list({ prefix, cursor, limit: 1000 });
    out.push(...res.blobs.map((b) => b.pathname));
    cursor = res.hasMore ? res.cursor : undefined;
  } while (cursor);
  return out;
}

function parse<T>(raw: unknown): T | null {
  if (raw == null) return null;
  if (typeof raw !== "string") return raw as T;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/* ---------------- docs ---------------- */

export async function getDoc<T>(key: string): Promise<T | null> {
  const redis = getRedis();
  if (redis) return parse<T>(await redis.get(`${PREFIX}:doc:${key}`));
  if (hasBlob()) return parse<T>(await blobReadText(`docs/${key}.json`));
  return parse<T>(memory.get(`doc:${key}`));
}

export async function setDoc(key: string, value: unknown) {
  const redis = getRedis();
  if (redis) {
    await redis.set(`${PREFIX}:doc:${key}`, JSON.stringify(value));
    return;
  }
  if (hasBlob()) return blobWrite(`docs/${key}.json`, value);
  guardProd();
  memory.set(`doc:${key}`, JSON.stringify(value));
}

/* ---------------- coleções ---------------- */

const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_.-]/g, "_").slice(0, 120);

export async function getItem<T>(collection: string, id: string): Promise<T | null> {
  const redis = getRedis();
  if (redis) return parse<T>(await redis.hget(`${PREFIX}:col:${collection}`, safeId(id)));
  if (hasBlob()) return parse<T>(await blobReadText(`${collection}/${safeId(id)}.json`));
  return parse<T>(memory.get(`col:${collection}:${safeId(id)}`));
}

export async function putItem(collection: string, id: string, value: unknown) {
  const redis = getRedis();
  if (redis) {
    await redis.hset(`${PREFIX}:col:${collection}`, { [safeId(id)]: JSON.stringify(value) });
    return;
  }
  if (hasBlob()) return blobWrite(`${collection}/${safeId(id)}.json`, value);
  guardProd();
  memory.set(`col:${collection}:${safeId(id)}`, JSON.stringify(value));
}

export async function deleteItem(collection: string, id: string) {
  const redis = getRedis();
  if (redis) {
    await redis.hdel(`${PREFIX}:col:${collection}`, safeId(id));
    return;
  }
  if (hasBlob()) {
    await del(`${collection}/${safeId(id)}.json`);
    return;
  }
  memory.delete(`col:${collection}:${safeId(id)}`);
}

export async function listItems<T>(collection: string): Promise<T[]> {
  const redis = getRedis();
  if (redis) {
    const all = (await redis.hgetall<Record<string, unknown>>(`${PREFIX}:col:${collection}`)) ?? {};
    return Object.values(all).map((v) => parse<T>(v)).filter((v): v is T => v !== null);
  }
  if (hasBlob()) {
    const paths = await blobListAll(`${collection}/`);
    const out: T[] = [];
    for (let i = 0; i < paths.length; i += 20) {
      const chunk = await Promise.all(paths.slice(i, i + 20).map((p) => blobReadText(p)));
      for (const t of chunk) {
        const v = parse<T>(t);
        if (v) out.push(v);
      }
    }
    return out;
  }
  const out: T[] = [];
  for (const [k, v] of memory) if (k.startsWith(`col:${collection}:`)) out.push(JSON.parse(v) as T);
  return out;
}
