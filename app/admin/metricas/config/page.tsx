import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AdminNav from "@/components/AdminNav";
import CopyField from "@/components/CopyField";
import { isAdmin } from "@/lib/auth";
import { appConfigured, listConnections } from "@/lib/meta";
import { listSales, listWebhookLog, webhookSecret } from "@/lib/sales";
import { META_URL_PARAMS } from "@/lib/tracking";
import { disconnect, connectToken, reloadAccounts, removeSale, toggleAccount } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Conexões — Painel", robots: { index: false, follow: false } };

const fmt = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" });
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default async function ConfigPage({ searchParams }: { searchParams: Promise<{ ok?: string; erro?: string }> }) {
  if (!(await isAdmin())) redirect("/admin");
  const { ok, erro } = await searchParams;

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "seu-dominio";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${proto}://${host}`;

  const [connections, sales, log] = await Promise.all([listConnections(), listSales(), listWebhookLog()]);
  const secret = webhookSecret();
  const hasApp = appConfigured();

  return (
    <main className="admin">
      <AdminNav active="/admin/metricas/config" />
      <div className="admin-head">
        <div>
          <span className="stamp mono">Configuração</span>
          <h1 style={{ marginTop: 10 }}>Conexões e vendas</h1>
        </div>
      </div>

      {ok && <p className="okmsg">{ok}</p>}
      {erro && <p className="warn">{erro}</p>}

      {/* ---------------- 1. Parâmetros ---------------- */}
      <section className="panel">
        <h2>1. Parâmetros de URL dos anúncios</h2>
        <p className="sub">
          Em cada anúncio, no Gerenciador do Meta: <b>Rastreamento → Parâmetros de URL</b>, cole o texto abaixo. Vale para
          todas as contas. Dica: ao duplicar anúncios, os parâmetros vão junto.
        </p>
        <CopyField label="Parâmetros de URL" value={META_URL_PARAMS} />
        <p className="sub">
          Em outra landing page ou link de checkout direto, as UTMs chegam do mesmo jeito. Nesta página elas ficam guardadas
          por 30 dias e são repassadas sozinhas para links de checkout (Hotmart, Kiwify, Eduzz, Monetizze, Ticto,
          Perfect Pay, Greenn…). Para outro domínio, adicione <code>data-checkout</code> no link.
        </p>
      </section>

      {/* ---------------- 2. Perfis do Facebook ---------------- */}
      <section className="panel">
        <h2>2. Perfis do Facebook (gastos)</h2>
        <p className="sub">
          Conecte cada perfil que tem acesso às suas contas de anúncio. O painel soma todas e deixa filtrar por conta.
        </p>

        {connections.length > 0 && (
          <div className="conns">
            {connections.map((c) => (
              <div className="conn" key={c.id}>
                <div className="conn-head">
                  <div>
                    <b>{c.nome}</b>
                    <small>
                      {c.contas.length} conta(s) ·{" "}
                      {c.expiraEm ? `acesso vence em ${new Date(c.expiraEm).toLocaleDateString("pt-BR")}` : "acesso sem vencimento informado"}
                    </small>
                  </div>
                  <div className="admin-actions">
                    <form action={reloadAccounts}>
                      <input type="hidden" name="id" value={c.id} />
                      <button className="btn" type="submit">Recarregar contas</button>
                    </form>
                    <form action={disconnect}>
                      <input type="hidden" name="id" value={c.id} />
                      <button className="btn btn-danger" type="submit">Desconectar</button>
                    </form>
                  </div>
                </div>
                <ul className="accs">
                  {c.contas.map((a) => (
                    <li key={a.id}>
                      <span>
                        {a.nome} <small className="mono dim">{a.id.replace("act_", "")} · {a.moeda}</small>
                      </span>
                      <form action={toggleAccount}>
                        <input type="hidden" name="id" value={a.id} />
                        <input type="hidden" name="ativa" value={a.ativa ? "0" : "1"} />
                        <button className={`toggle ${a.ativa ? "on" : ""}`} type="submit" aria-pressed={a.ativa}>
                          {a.ativa ? "Acompanhando" : "Ignorada"}
                        </button>
                      </form>
                    </li>
                  ))}
                  {c.contas.length === 0 && <li className="dim">Nenhuma conta de anúncio visível para este perfil.</li>}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="connect-box">
          <h3>Conectar perfil</h3>
          {hasApp ? (
            <>
              <a className="btn btn-primary" href="/admin/meta/login">
                Entrar com Facebook
              </a>
              <p className="sub">
                Para conectar <b>outro perfil</b>: saia do Facebook neste navegador (ou use uma janela anônima, entre no
                painel e clique de novo). Cada perfil precisa ser administrador ou testador do seu app no Meta for
                Developers.
              </p>
            </>
          ) : (
            <p className="warn">
              Para o botão &quot;Entrar com Facebook&quot;, defina <code>META_APP_ID</code> e <code>META_APP_SECRET</code> na
              Vercel (veja o README). Enquanto isso, dá para colar um token abaixo.
            </p>
          )}
          <form action={connectToken} className="token-form">
            <div className="field">
              <label htmlFor="token">Ou cole um token de acesso (com permissão ads_read)</label>
              <input id="token" name="token" type="password" placeholder="EAAB…" autoComplete="off" />
            </div>
            <button className="btn" type="submit">Conectar com token</button>
          </form>
        </div>
      </section>

      {/* ---------------- 3. Vendas ---------------- */}
      <section className="panel">
        <h2>3. Webhook de vendas</h2>
        {secret ? (
          <>
            <p className="sub">
              Na sua plataforma de vendas, cadastre um webhook (eventos de compra aprovada, reembolso e chargeback) com a URL
              abaixo. Troque <code>p=checkout</code> pelo nome da plataforma (ex.: <code>p=kiwify</code>). Vendas sem UTM são
              ligadas ao anúncio pelo e-mail do lead.
            </p>
            <CopyField label="URL do webhook" value={`${origin}/api/vendas?key=${secret}&p=checkout`} />
          </>
        ) : (
          <p className="warn">Defina ADMIN_PASSWORD (ou WEBHOOK_SECRET) para gerar a URL do webhook.</p>
        )}

        <h3>Últimos webhooks recebidos</h3>
        {log.length === 0 ? (
          <p className="sub">Nenhum ainda. Use o botão de teste da plataforma para conferir se chega aqui.</p>
        ) : (
          <ul className="log">
            {log.map((l, i) => (
              <li key={i}>
                <details>
                  <summary>
                    <span className={l.ok ? "pos" : "neg"}>{l.ok ? "✓" : "✗"}</span> <span className="mono dim">{fmt.format(new Date(l.at))}</span>{" "}
                    {l.resumo}
                  </summary>
                  <pre>{l.corpo}</pre>
                </details>
              </li>
            ))}
          </ul>
        )}

        <h3>Vendas registradas ({sales.length})</h3>
        <div className="table-wrap">
          {sales.length === 0 ? (
            <div className="empty">Nenhuma venda recebida ainda.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Status</th>
                  <th className="num">Valor</th>
                  <th>E-mail</th>
                  <th>Produto</th>
                  <th>Plataforma</th>
                  <th>UTM</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {sales.slice(0, 200).map((s) => (
                  <tr key={s.id}>
                    <td className="mono">{fmt.format(new Date(s.createdAt))}</td>
                    <td className={s.status === "aprovada" ? "pos" : s.status === "reembolsada" ? "neg" : "dim"}>{s.status}</td>
                    <td className="num">{brl(s.valor)}</td>
                    <td>{s.email ?? "—"}</td>
                    <td>{s.produto ?? "—"}</td>
                    <td>{s.plataforma}</td>
                    <td className="mono dim">{s.utm?.utm_campaign ?? s.utm?.src ?? "—"}</td>
                    <td>
                      <form action={removeSale}>
                        <input type="hidden" name="id" value={s.id} />
                        <button className="btn btn-danger" type="submit">Excluir</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </main>
  );
}
