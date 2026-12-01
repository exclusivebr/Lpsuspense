import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { connectWithToken, exchangeCode, toLongLived } from "@/lib/meta";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = url.origin;
  const config = (p: Record<string, string>) => NextResponse.redirect(`${origin}/admin/metricas/config?${new URLSearchParams(p)}`);
  if (!(await isAdmin())) return NextResponse.redirect(`${origin}/admin`);

  const jar = await cookies();
  const expected = jar.get("meta_oauth_state")?.value;
  jar.delete({ name: "meta_oauth_state", path: "/admin/meta" });

  if (url.searchParams.get("error")) return config({ erro: url.searchParams.get("error_description") || "Login cancelado." });
  const code = url.searchParams.get("code");
  if (!code || !expected || url.searchParams.get("state") !== expected) return config({ erro: "Login expirado. Tente de novo." });

  try {
    const short = await exchangeCode(code, `${origin}/admin/meta/callback`);
    const long = await toLongLived(short);
    const conn = await connectWithToken(long.token, long.expiraEm);
    return config({ ok: `Perfil ${conn.nome} conectado com ${conn.contas.length} conta(s) de anúncio.` });
  } catch (err) {
    return config({ erro: err instanceof Error ? err.message : "Não foi possível conectar." });
  }
}
