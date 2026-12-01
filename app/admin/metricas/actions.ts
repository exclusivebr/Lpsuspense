"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { connectWithToken, refreshAccounts, removeConnection, setAccountActive } from "@/lib/meta";
import { deleteItem } from "@/lib/store";

const CONFIG = "/admin/metricas/config";

async function guard() {
  if (!(await isAdmin())) redirect("/admin");
}

function back(params: Record<string, string>): never {
  redirect(`${CONFIG}?${new URLSearchParams(params)}`);
}

export async function connectToken(formData: FormData) {
  await guard();
  const token = String(formData.get("token") ?? "").trim();
  if (!token) back({ erro: "Cole o token de acesso." });
  let nome = "";
  try {
    nome = (await connectWithToken(token)).nome;
  } catch (err) {
    back({ erro: err instanceof Error ? err.message : "Não foi possível conectar." });
  }
  back({ ok: `Perfil ${nome} conectado.` });
}

export async function disconnect(formData: FormData) {
  await guard();
  await removeConnection(String(formData.get("id") ?? ""));
  revalidatePath(CONFIG);
}

export async function reloadAccounts(formData: FormData) {
  await guard();
  try {
    await refreshAccounts(String(formData.get("id") ?? ""));
  } catch (err) {
    back({ erro: err instanceof Error ? err.message : "Não foi possível atualizar." });
  }
  back({ ok: "Lista de contas atualizada." });
}

export async function toggleAccount(formData: FormData) {
  await guard();
  await setAccountActive(String(formData.get("id") ?? ""), formData.get("ativa") === "1");
  revalidatePath(CONFIG);
}

export async function removeSale(formData: FormData) {
  await guard();
  await deleteItem("vendas", String(formData.get("id") ?? ""));
  revalidatePath(CONFIG);
}
