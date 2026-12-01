import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { appConfigured, oauthUrl } from "@/lib/meta";

export const dynamic = "force-dynamic";

/** Abre o "Entrar com Facebook". Faça logout do Facebook antes para conectar outro perfil. */
export async function GET(req: Request) {
  const origin = new URL(req.url).origin;
  if (!(await isAdmin())) return NextResponse.redirect(`${origin}/admin`);
  if (!appConfigured()) {
    return NextResponse.redirect(`${origin}/admin/metricas/config?erro=${encodeURIComponent("Defina META_APP_ID e META_APP_SECRET na Vercel.")}`);
  }
  const state = randomBytes(16).toString("hex");
  const jar = await cookies();
  jar.set("meta_oauth_state", state, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/admin/meta", maxAge: 600 });
  return NextResponse.redirect(oauthUrl(`${origin}/admin/meta/callback`, state));
}
