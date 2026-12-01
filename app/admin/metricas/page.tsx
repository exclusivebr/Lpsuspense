import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AdminNav from "@/components/AdminNav";
import { isAdmin } from "@/lib/auth";
import { listLeads } from "@/lib/db";
import { fetchInsights, listConnections, type InsightRow } from "@/lib/meta";
import { addDays, buildReport, dayOf, ORGANIC, UNKNOWN_META, type Level, type MetricRow } from "@/lib/metrics";
import { listSales } from "@/lib/sales";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Métricas — Painel", robots: { index: false, follow: false } };

type Search = { p?: string; de?: string; ate?: string; conta?: string; nivel?: string; fresh?: string };

const PERIODS: Record<string, string> = {
  hoje: "Hoje",
  ontem: "Ontem",
  "7d": "Últimos 7 dias",
  "14d": "Últimos 14 dias",
  "30d": "Últimos 30 dias",
  mes: "Este mês",
  mespassado: "Mês passado",
  custom: "Personalizado",
};

const LEVELS: Record<Level, string> = { campaign: "Campanha", adset: "Conjunto", ad: "Anúncio" };

function range(p: string, de?: string, ate?: string): [string, string] {
  const today = dayOf(Date.now());
  switch (p) {
    case "hoje":
      return [today, today];
    case "ontem":
      return [addDays(today, -1), addDays(today, -1)];
    case "14d":
      return [addDays(today, -13), today];
    case "30d":
      return [addDays(today, -29), today];
    case "mes":
      return [`${today.slice(0, 8)}01`, today];
    case "mespassado": {
      const last = addDays(`${today.slice(0, 8)}01`, -1);
      return [`${last.slice(0, 8)}01`, last];
    }
    case "custom": {
      const ok = (d?: string) => !!d && /^\d{4}-\d{2}-\d{2}$/.test(d);
      const a = ok(de) ? de! : addDays(today, -6);
      const b = ok(ate) ? ate! : today;
      return a <= b ? [a, b] : [b, a];
    }
    default:
      return [addDays(today, -6), today];
  }
}

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const int = (n: number) => n.toLocaleString("pt-BR");
const div = (a: number, b: number) => (b > 0 ? a / b : null);
const money = (n: number | null) => (n === null ? "—" : brl(n));
const pct = (n: number | null) => (n === null ? "—" : `${(n * 100).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`);
const roas = (n: number | null) => (n === null ? "—" : `${n.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}x`);
const short = (d: string) => d.split("-").reverse().join("/");

function Cells({ r }: { r: Omit<MetricRow, "key" | "nome"> }) {
  const lucro = r.faturamento - r.gasto;
  return (
    <>
      <td className="num">{brl(r.gasto)}</td>
      <td className="num">{int(r.impressoes)}</td>
      <td className="num">{int(r.cliques)}</td>
      <td className="num">{pct(div(r.cliques, r.impressoes))}</td>
      <td className="num">{money(div(r.gasto, r.cliques))}</td>
      <td className="num">{int(r.leads)}</td>
      <td className="num">{money(div(r.gasto, r.leads))}</td>
      <td className="num">{int(r.vendas)}</td>
      <td className="num">{money(div(r.gasto, r.vendas))}</td>
      <td className="num">{brl(r.faturamento)}</td>
      <td className="num">{roas(div(r.faturamento, r.gasto))}</td>
      <td className={`num ${lucro > 0 ? "pos" : lucro < 0 ? "neg" : ""}`}>{brl(lucro)}</td>
    </>
  );
}

const HEAD = ["Gasto", "Impr.", "Cliques", "CTR", "CPC", "Leads", "CPL", "Vendas", "CPA", "Faturamento", "ROAS", "Lucro"];

export default async function MetricasPage({ searchParams }: { searchParams: Promise<Search> }) {
  if (!(await isAdmin())) redirect("/admin");
  const sp = await searchParams;
  let p = sp.p && PERIODS[sp.p] ? sp.p : "7d";
  // Mexeu nas datas sem escolher "Personalizado": vale o que foi digitado.
  const preset = range(p);
  if ((sp.de && sp.de !== preset[0]) || (sp.ate && sp.ate !== preset[1])) p = "custom";
  const [since, until] = range(p, sp.de, sp.ate);
  const level: Level = sp.nivel === "adset" || sp.nivel === "ad" ? sp.nivel : "campaign";
  const fresh = sp.fresh === "1";

  const connections = await listConnections();
  const allAccounts = connections.flatMap((c) => c.contas.filter((a) => a.ativa).map((a) => ({ conn: c, acc: a })));
  const conta = allAccounts.some((x) => x.acc.id === sp.conta) ? sp.conta! : "";
  const selected = conta ? allAccounts.filter((x) => x.acc.id === conta) : allAccounts;

  const errors: string[] = [];
  const [insightLists, leads, sales] = await Promise.all([
    Promise.all(
      selected.map(({ conn, acc }) =>
        fetchInsights(conn, acc, since, until, fresh).catch((err: unknown) => {
          errors.push(`${acc.nome} (${conn.nome}): ${err instanceof Error ? err.message : "erro"}`);
          return [] as InsightRow[];
        }),
      ),
    ),
    listLeads(),
    listSales(),
  ]);
  const insights = insightLists.flat();
  const report = buildReport({ level, insights, leads, sales, since, until, accountFilter: conta || undefined });
  const t = report.totals;
  const lucro = t.faturamento - t.gasto;
  const foreign = [...new Set(selected.map((x) => x.acc.moeda).filter((m) => m !== "BRL"))];

  const expiring = connections.filter((c) => c.expiraEm && new Date(c.expiraEm).getTime() - Date.now() < 7 * 86_400_000);

  const qs = (extra: Record<string, string>) =>
    `?${new URLSearchParams({ p, ...(p === "custom" ? { de: since, ate: until } : {}), ...(conta ? { conta } : {}), nivel: level, ...extra })}`;

  return (
    <main className="admin">
      <AdminNav active="/admin/metricas" />
      <div className="admin-head">
        <div>
          <span className="stamp mono">Tráfego</span>
          <h1 style={{ marginTop: 10 }}>Métricas dos anúncios</h1>
          <p className="sub">
            {short(since)} a {short(until)} · {conta ? selected[0]?.acc.nome : `${allAccounts.length} conta(s)`}
          </p>
        </div>
        <div className="admin-actions">
          <Link className="btn" href={qs({ fresh: "1" })}>
            Atualizar gastos
          </Link>
        </div>
      </div>

      {connections.length === 0 && (
        <p className="warn">
          Nenhum perfil do Facebook conectado ainda: os gastos ficam zerados.{" "}
          <Link href="/admin/metricas/config">Conectar agora →</Link>
        </p>
      )}
      {expiring.map((c) => (
        <p className="warn" key={c.id}>
          O acesso do perfil <b>{c.nome}</b> vence em {new Date(c.expiraEm!).toLocaleDateString("pt-BR")}.{" "}
          <Link href="/admin/metricas/config">Reconectar →</Link>
        </p>
      ))}
      {errors.map((e) => (
        <p className="warn" key={e}>
          {e}
        </p>
      ))}
      {foreign.length > 0 && (
        <p className="warn">
          Há conta(s) em {foreign.join(", ")}: o gasto delas aparece sem conversão, somado como se fosse real (R$).
        </p>
      )}

      <form className="filters" method="get">
        <div className="field">
          <label htmlFor="p">Período</label>
          <select id="p" name="p" defaultValue={p}>
            {Object.entries(PERIODS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="de">De (personalizado)</label>
          <input id="de" name="de" type="date" defaultValue={since} />
        </div>
        <div className="field">
          <label htmlFor="ate">Até</label>
          <input id="ate" name="ate" type="date" defaultValue={until} />
        </div>
        <div className="field">
          <label htmlFor="conta">Conta</label>
          <select id="conta" name="conta" defaultValue={conta}>
            <option value="">Todas as contas</option>
            {connections.map((c) => (
              <optgroup key={c.id} label={c.nome}>
                {c.contas
                  .filter((a) => a.ativa)
                  .map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nome}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="nivel">Ver por</label>
          <select id="nivel" name="nivel" defaultValue={level}>
            {Object.entries(LEVELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <button className="btn btn-primary" type="submit">
          Aplicar
        </button>
      </form>

      <div className="stats">
        <div className="stat"><b>{brl(t.gasto)}</b><span>Gasto</span></div>
        <div className="stat"><b>{brl(t.faturamento)}</b><span>Faturamento</span></div>
        <div className="stat"><b className={lucro > 0 ? "pos" : lucro < 0 ? "neg" : ""}>{brl(lucro)}</b><span>Lucro</span></div>
        <div className="stat"><b>{roas(div(t.faturamento, t.gasto))}</b><span>ROAS</span></div>
        <div className="stat"><b>{int(t.leads)}</b><span>Leads</span></div>
        <div className="stat"><b>{money(div(t.gasto, t.leads))}</b><span>CPL</span></div>
        <div className="stat"><b>{int(t.vendas)}</b><span>Vendas{t.reembolsos ? ` · ${t.reembolsos} reemb.` : ""}</span></div>
        <div className="stat"><b>{money(div(t.gasto, t.vendas))}</b><span>CPA</span></div>
      </div>

      {!conta && report.porConta.length > 1 && (
        <>
          <h2 className="section-title">Por conta</h2>
          <div className="table-wrap" style={{ marginBottom: 28 }}>
            <table>
              <thead>
                <tr>
                  <th>Conta</th>
                  {HEAD.map((h) => (
                    <th key={h} className="num">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {report.porConta.map((r) => (
                  <tr key={r.key}>
                    <td>{r.nome}</td>
                    <Cells r={r} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <h2 className="section-title">Por {LEVELS[level].toLowerCase()}</h2>
      <div className="table-wrap">
        {report.rows.length === 0 ? (
          <div className="empty">Sem gasto, leads ou vendas neste período.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>{LEVELS[level]}</th>
                {HEAD.map((h) => (
                  <th key={h} className="num">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {report.rows.map((r) => (
                <tr key={r.key} className={r.key === ORGANIC || r.key === UNKNOWN_META ? "muted-row" : undefined}>
                  <td className="name-cell">
                    <span>{r.nome || "(sem nome)"}</span>
                    {(r.pai || (r.conta && !conta)) && (
                      <small>{[r.pai, !conta ? r.conta : undefined].filter(Boolean).join(" · ")}</small>
                    )}
                  </td>
                  <Cells r={r} />
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="sub" style={{ marginTop: 14 }}>
        Leads e vendas contam pela data em que aconteceram. Venda sem UTM é ligada ao anúncio pelo e-mail do lead.
        Faturamento = valor bruto das vendas aprovadas.
      </p>
    </main>
  );
}
