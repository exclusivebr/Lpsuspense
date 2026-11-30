import { Award, Compass, Infinity as InfinityIcon, Network, RefreshCcw, Telescope } from "lucide-react";
import SectionHeading from "./SectionHeading";

const ITEMS = [
  { icon: Award, title: "Experiência real de mercado", text: "Aprenda com quem trabalha diariamente com gestão de tráfego pago e operações digitais." },
  { icon: Compass, title: "Acompanhamento estratégico", text: "Tenha direcionamento durante 60 dias para desenvolver suas habilidades." },
  { icon: Telescope, title: "Visão de negócio", text: "Aprenda a enxergar além das plataformas de anúncios e desenvolva uma mentalidade profissional." },
  { icon: RefreshCcw, title: "Conhecimento atualizado", text: "Esteja conectado às mudanças e oportunidades do mercado digital." },
  { icon: Network, title: "Networking vitalício", text: "Construa relacionamentos profissionais que vão além do período da mentoria." },
  { icon: InfinityIcon, title: "Ecossistema próprio", text: "Tenha acesso permanente ao app e à comunidade Marcha no Tráfego." },
];

export default function Differentials() {
  return (
    <section aria-labelledby="diff-title" className="relative py-24 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Diferenciais" id="diff-title" title={<>Por que escolher a <span className="text-gradient">Marcha no Tráfego?</span></>} />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal spotlight glow-card glow-card-hover group overflow-hidden p-7" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <div aria-hidden className="absolute -right-16 -top-16 size-40 rounded-full bg-cyan/0 blur-3xl transition-colors duration-700 group-hover:bg-cyan/15" />
              <span className="icon-tile size-14 rounded-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]"><Icon className="size-6" aria-hidden /></span>
              <h3 className="mt-6 font-display text-lg font-bold text-snow">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-mist">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
