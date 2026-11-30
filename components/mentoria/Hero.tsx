import { BarChart3, MousePointerClick, Target, TrendingUp } from "lucide-react";
import { siteConfig } from "@/config/mentoria";
import MentorPhoto from "./MentorPhoto";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pt-[104px] pb-16 sm:pt-32 lg:pb-24">
      {/* Fundo */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-blue/25 blur-[140px]" />
        <div className="absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-cyan/10 blur-[120px]" />
      </div>

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="min-w-0">
          <p className="eyebrow reveal flex-wrap gap-y-1 !tracking-[0.12em] sm:!tracking-[0.18em]">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan" />
              <span className="relative size-2 rounded-full bg-cyan" />
            </span>
            <span className="whitespace-nowrap">MENTORIA EM GRUPO</span> <span className="hidden text-cyan/50 sm:inline">|</span>{" "}
            <span className="whitespace-nowrap">60 DIAS DE ACOMPANHAMENTO</span>
          </p>

          <h1
            id="hero-title"
            className="reveal mt-6 font-display text-[2.35rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance uppercase sm:text-6xl lg:text-[4.1rem]"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            Chegou a hora de elevar o seu nível no <span className="text-gradient">tráfego pago.</span>
          </h1>

          <div className="reveal mt-6 max-w-xl space-y-4 text-base leading-relaxed text-mist sm:text-lg" style={{ "--d": "160ms" } as React.CSSProperties}>
            <p>
              Tenha <strong className="font-semibold text-snow">60 dias de acompanhamento</strong> com quem vive o mercado digital na prática.
              Aprenda estratégias, desenvolva suas habilidades, amplie suas conexões e esteja preparado para conquistar novas oportunidades no
              tráfego pago.
            </p>
            <p>
              Chega de tentar descobrir tudo sozinho. Tenha direcionamento, estratégia e acesso a um ecossistema de profissionais que buscam
              evoluir constantemente.
            </p>
          </div>

          <div className="reveal mt-9" style={{ "--d": "240ms" } as React.CSSProperties}>
            <WhatsAppButton section="hero" className="w-full sm:w-auto">
              QUERO FAZER PARTE DA MENTORIA
            </WhatsAppButton>
            <p className="mt-4 max-w-md text-sm text-mist/80">
              Converse diretamente com nossa equipe pelo WhatsApp e conheça as condições de participação.
            </p>
          </div>
        </div>

        {/* Foto do mentor + elementos de campanha */}
        <div className="reveal relative mx-auto w-full max-w-[440px] lg:max-w-none" style={{ "--d": "200ms" } as React.CSSProperties}>
          <div aria-hidden className="absolute inset-x-6 bottom-0 top-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,141,255,0.55),transparent_65%)] blur-2xl" />
          <div className="glow-card relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <svg aria-hidden className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 400 500" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hero-line" x1="0" x2="1">
                  <stop offset="0" stopColor="#008DFF" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#00DCE8" />
                  <stop offset="1" stopColor="#008DFF" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#00DCE8" stopOpacity="0.22" />
                  <stop offset="1" stopColor="#00DCE8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 330 C60 320 80 260 140 270 S220 200 260 210 S340 120 400 100 V500 H0Z" fill="url(#hero-area)" />
              <path d="M0 330 C60 320 80 260 140 270 S220 200 260 210 S340 120 400 100" fill="none" stroke="url(#hero-line)" strokeWidth="2.5" strokeDasharray="6 6" className="animate-dash" />
            </svg>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(5,9,13,0.9))]" />
            <MentorPhoto photo={siteConfig.mentor.heroPhoto} priority sizes="(min-width: 1024px) 45vw, 90vw" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="font-display text-sm font-bold tracking-[0.12em] text-snow">LUIS FERNANDO MANTOVAM</p>
              <p className="mt-1 text-xs text-mist">CEO da Agência Mantovam · Fundador da Marcha no Tráfego</p>
            </div>
          </div>

          {/* Indicadores visuais (decorativos, sem números inventados) */}
          <div aria-hidden className="absolute -left-3 top-[14%] animate-float sm:-left-10">
            <div className="glow-card flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl shadow-black/50 backdrop-blur">
              <span className="icon-tile size-9 rounded-lg"><TrendingUp className="size-4" /></span>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-mist">CAMPANHAS</p>
                <svg viewBox="0 0 80 20" className="mt-1 h-4 w-20"><path d="M0 16 L14 12 L26 14 L40 7 L54 9 L68 3 L80 4" fill="none" stroke="#00DCE8" strokeWidth="2" strokeLinecap="round" /></svg>
              </div>
            </div>
          </div>
          <div aria-hidden className="absolute -right-2 top-[44%] animate-float [animation-delay:-2.5s] sm:-right-8">
            <div className="glow-card flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl shadow-black/50 backdrop-blur">
              <span className="icon-tile size-9 rounded-lg"><Target className="size-4" /></span>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-mist">PERFORMANCE</p>
                <div className="mt-1.5 flex items-end gap-1">
                  {[6, 9, 7, 12, 10, 15].map((h, i) => (
                    <span key={i} className="w-1.5 rounded-sm bg-gradient-to-t from-blue to-cyan" style={{ height: h }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div aria-hidden className="absolute bottom-[20%] -left-2 hidden animate-float [animation-delay:-4s] sm:-left-6 sm:block">
            <div className="glow-card flex items-center gap-2.5 rounded-full px-4 py-2.5 shadow-2xl shadow-black/50 backdrop-blur">
              <MousePointerClick className="size-4 text-cyan" />
              <BarChart3 className="size-4 text-blue" />
              <span className="text-[10px] font-semibold tracking-[0.16em] text-mist">DADOS · DECISÃO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
