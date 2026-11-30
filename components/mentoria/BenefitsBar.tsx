import { CalendarCheck2, Infinity as InfinityIcon, Network, UsersRound } from "lucide-react";

const ITEMS = [
  { icon: CalendarCheck2, title: "60 DIAS", text: "De acompanhamento" },
  { icon: UsersRound, title: "EM GRUPO", text: "Mentoria estratégica" },
  { icon: Network, title: "VITALÍCIO", text: "Grupo de networking" },
  { icon: InfinityIcon, title: "VITALÍCIO", text: "Comunidade Marcha no Tráfego" },
];

export default function BenefitsBar() {
  return (
    <section id="beneficios" aria-label="Principais benefícios" className="relative">
      <div className="container-x">
        <ul className="glow-card grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={text}
              className={`reveal group relative flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:p-7 ${
                i % 2 === 0 ? "border-r border-line" : ""
              } ${i < 2 ? "border-b border-line lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""}`}
              style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
            >
              <span className="icon-tile transition-transform duration-500 group-hover:scale-110">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-xl font-extrabold tracking-[-0.01em] text-snow sm:text-2xl">{title}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-mist sm:text-sm">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
