import { ArrowUpRight, CalendarCheck2, Infinity as InfinityIcon, Network, UsersRound } from "lucide-react";

const ITEMS = [
  { icon: CalendarCheck2, title: "60 DIAS", count: 60, text: "De acompanhamento", href: "#como-funciona" },
  { icon: UsersRound, title: "EM GRUPO", text: "Mentoria estratégica", href: "#a-mentoria" },
  { icon: Network, title: "VITALÍCIO", text: "Grupo de networking", href: "#networking" },
  { icon: InfinityIcon, title: "VITALÍCIO", text: "Comunidade Marcha no Tráfego", href: "#comunidade" },
];

export default function BenefitsBar() {
  return (
    <section id="beneficios" aria-label="Principais benefícios" className="relative">
      <div className="container-x">
        <ul className="glow-card grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, count, text, href }, i) => (
            <li
              key={text}
              className={`reveal ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""}`}
              style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
            >
              <a
                href={href}
                className="spotlight group relative flex h-full flex-col items-start gap-4 p-5 transition-colors duration-300 hover:bg-cyan/[0.04] sm:flex-row sm:items-center sm:p-7"
              >
                <span className="icon-tile transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="flex-1">
                  <p className="font-display text-xl font-extrabold tracking-[-0.01em] text-snow sm:text-2xl">
                    {count ? (
                      <>
                        <span data-count-to={count}>{count}</span> DIAS
                      </>
                    ) : (
                      title
                    )}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-snug text-mist sm:text-sm">{text}</p>
                </div>
                <ArrowUpRight
                  className="absolute right-4 top-4 size-4 text-cyan opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
