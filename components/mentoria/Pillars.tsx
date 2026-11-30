import { ArrowRight, Compass, Infinity as InfinityIcon, GraduationCap, Lightbulb, MessagesSquare, TrendingUp, UsersRound } from "lucide-react";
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
    <section id="como-funciona" aria-labelledby="pillars-title" className="relative overflow-hidden bg-navy py-24 sm:py-32">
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
              <circle cx="60" cy="60" r="52" fill="none" stroke="url(#ring)" strokeWidth="6" strokeLinecap="round" strokeDasharray="326.7" className="ring-prog" />
              {Array.from({ length: 60 }).map((_, i) => {
                const a = (i / 60) * Math.PI * 2;
                return <line key={i} x1={60 + Math.cos(a) * 42} y1={60 + Math.sin(a) * 42} x2={60 + Math.cos(a) * 45} y2={60 + Math.sin(a) * 45} stroke="rgba(0,220,232,.35)" strokeWidth="0.8" />;
              })}
            </svg>
            <div className="text-center">
              <p className="font-display text-5xl font-extrabold text-snow sm:text-6xl" data-count-to="60">60</p>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan">DIAS</p>
            </div>
          </div>
        </div>

        {/* Jornada: 60 dias de acompanhamento + acesso vitalício */}
        <div className="reveal mt-14 rounded-3xl border border-line bg-ink/60 p-6 sm:p-8" aria-label="Sua jornada na mentoria">
          <div className="grid gap-6 md:grid-cols-[1fr_auto_0.7fr] md:items-center md:gap-4">
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] text-mist uppercase">
                <span>Você entra</span>
                <span className="text-cyan">60 dias de acompanhamento</span>
              </div>
              <div className="relative mt-3 h-2.5 overflow-hidden rounded-full bg-snow/[0.06]">
                <div className="fill-x absolute inset-0 rounded-full bg-gradient-to-r from-blue via-cyan to-cyan shadow-[0_0_20px_rgba(0,220,232,0.6)]" />
              </div>
            </div>
            <div className="pop hidden md:grid size-10 place-items-center rounded-full border border-cyan/50 bg-cyan/10 text-cyan" style={{ "--d2": "1.9s" } as React.CSSProperties}>
              <ArrowRight className="size-4" aria-hidden />
            </div>
            <div className="pop flex items-center gap-4 rounded-2xl border border-cyan/30 bg-cyan/[0.06] p-4" style={{ "--d2": "2.1s" } as React.CSSProperties}>
              <span className="icon-tile"><InfinityIcon className="size-5" aria-hidden /></span>
              <div>
                <p className="font-display text-sm font-bold text-snow">E depois? Você continua.</p>
                <p className="text-[13px] leading-snug text-mist">Networking e comunidade com acesso vitalício.</p>
              </div>
            </div>
          </div>
        </div>

        <ol className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal spotlight group relative bg-ink/90 p-7 transition-colors duration-500 hover:bg-navy-2 sm:p-8" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <div className="flex items-center justify-between">
                <span className="icon-tile transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon className="size-5" aria-hidden /></span>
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
