import { Compass, GraduationCap, Lightbulb, MessagesSquare, TrendingUp, UsersRound } from "lucide-react";
import SectionHeading from "./SectionHeading";
import WhatsAppButton from "./WhatsAppButton";

const PILLARS = [
  { icon: Compass, title: "Direcionamento estratégico", text: "Entenda quais caminhos fazem sentido para o seu momento profissional." },
  { icon: Lightbulb, title: "Conhecimento prático", text: "Tenha contato com estratégias e experiências aplicáveis ao mercado." },
  { icon: GraduationCap, title: "Desenvolvimento profissional", text: "Trabalhe sua visão de negócio, posicionamento e capacidade de tomar decisões." },
  { icon: MessagesSquare, title: "Troca de experiências", text: "Aprenda também com as dúvidas, desafios e experiências de outros participantes." },
  { icon: UsersRound, title: "Acompanhamento em grupo", text: "Desenvolva suas habilidades em um ambiente de aprendizado coletivo." },
  { icon: TrendingUp, title: "Evolução contínua", text: "Construa uma mentalidade de crescimento, execução e análise de resultados." },
];

export default function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="relative overflow-hidden bg-navy py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-blue/15 blur-[140px]" />
      </div>

      <div className="container-x relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <SectionHeading
            align="left"
            eyebrow="Como funciona"
            id="pillars-title"
            title={<><span className="text-gradient">60 dias de acompanhamento</span> para transformar a sua visão sobre o mercado digital.</>}
          />
          {/* Indicador visual dos 60 dias */}
          <div className="reveal relative mx-auto grid size-44 place-items-center sm:size-52 lg:ml-auto lg:mr-0" aria-hidden>
            <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
              <defs>
                <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#00DCE8" />
                  <stop offset="1" stopColor="#008DFF" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(166,177,187,.12)" strokeWidth="6" />
              <circle cx="60" cy="60" r="52" fill="none" stroke="url(#ring)" strokeWidth="6" strokeLinecap="round" strokeDasharray="326.7" strokeDashoffset="0" />
              {Array.from({ length: 60 }).map((_, i) => {
                const a = (i / 60) * Math.PI * 2;
                return <line key={i} x1={60 + Math.cos(a) * 42} y1={60 + Math.sin(a) * 42} x2={60 + Math.cos(a) * 45} y2={60 + Math.sin(a) * 45} stroke="rgba(0,220,232,.35)" strokeWidth="0.8" />;
              })}
            </svg>
            <div className="text-center">
              <p className="font-display text-5xl font-extrabold text-snow sm:text-6xl">60</p>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan">DIAS</p>
            </div>
          </div>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal group relative bg-ink/90 p-7 transition-colors duration-500 hover:bg-navy-2 sm:p-8" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <div className="flex items-center justify-between">
                <span className="icon-tile"><Icon className="size-5" aria-hidden /></span>
              </div>
              <h3 className="mt-6 font-display text-lg font-bold text-snow">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-mist">{text}</p>
              <span aria-hidden className="absolute inset-x-8 bottom-0 h-px scale-x-0 bg-gradient-to-r from-cyan to-blue transition-transform duration-500 group-hover:scale-x-100" />
            </li>
          ))}
        </ol>

        <div className="reveal mt-12 flex justify-center">
          <WhatsAppButton section="como_funciona" className="w-full sm:w-auto">
            QUERO TER ESSE ACOMPANHAMENTO
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
