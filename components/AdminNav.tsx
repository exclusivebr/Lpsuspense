import Link from "next/link";

const TABS = [
  { href: "/admin", label: "Leads" },
  { href: "/admin/metricas", label: "Métricas" },
  { href: "/admin/metricas/config", label: "Conexões e vendas" },
];

export default function AdminNav({ active }: { active: string }) {
  return (
    <nav className="admin-nav" aria-label="Painel">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} className={t.href === active ? "on" : undefined} aria-current={t.href === active ? "page" : undefined}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
