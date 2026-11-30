import Image from "next/image";
import { Bot, Megaphone, MessagesSquare, Newspaper, Rocket, Sparkles, TrendingUp, Wrench } from "lucide-react";
import { siteConfig } from "@/config/mentoria";
import Badge from "./Badge";
import WhatsAppButton from "./WhatsAppButton";

const TOPICS = [
  { icon: Newspaper, t: "Atualizações sobre o mercado digital." },
  { icon: Megaphone, t: "Novidades das plataformas de anúncios." },
  { icon: TrendingUp, t: "Conteúdos sobre tráfego pago." },
  { icon: Sparkles, t: "Estratégias de marketing digital." },
  { icon: Bot, t: "Informações sobre inteligência artificial." },
  { icon: Wrench, t: "Ferramentas e tendências do mercado." },
  { icon: MessagesSquare, t: "Compartilhamento de experiências." },
  { icon: Rocket, t: "Conteúdos voltados ao desenvolvimento profissional." },
];

/** Interface abstrata exibida até que os screenshots oficiais sejam adicionados. */
function ScreenPlaceholder({ variant }: { variant: "phone" | "desktop" }) {
  const rows = variant === "phone" ? 4 : 3;
  return (
    <div className="absolute inset-0 flex flex-col gap-3 bg-[linear-gradient(180deg,#0C141B,#05090D)] p-4" aria-hidden>
      <div className="flex items-center gap-2">
        <span className="size-6 rounded-md bg-gradient-to-br from-cyan to-blue" />
        <span className="h-2 w-20 rounded-full bg-snow/20" />
        <span className="ml-auto size-5 rounded-full bg-snow/10" />
      </div>
      <div className={`grid gap-3 ${variant === "desktop" ? "grid-cols-[0.5fr_1.5fr]" : ""}`}>
        {variant === "desktop" ? (
          <div className="space-y-2 rounded-lg border border-line p-2">
            {Array.from({ length: 6 }).map((_, i) => <span key={i} className={`block h-2 rounded-full ${i === 1 ? "bg-cyan/60" : "bg-snow/10"}`} />)}
          </div>
        ) : null}
        <div className="space-y-3">
          <div className="relative h-20 overflow-hidden rounded-lg border border-cyan/20 bg-cyan/[0.06]">
            <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <path d="M0 50 C30 45 40 30 70 34 S120 15 150 20 S190 8 200 6" fill="none" stroke="#00DCE8" strokeWidth="2" />
            </svg>
          </div>
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-lg border border-line bg-snow/[0.03] p-2.5">
              <span className="size-7 shrink-0 rounded-md bg-blue/30" />
              <div className="flex-1 space-y-1.5">
                <span className="block h-1.5 w-3/4 rounded-full bg-snow/20" />
                <span className="block h-1.5 w-1/2 rounded-full bg-snow/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Screen({ variant }: { variant: "phone" | "desktop" }) {
  const shot = variant === "phone" ? siteConfig.community.phoneScreenshot : siteConfig.community.desktopScreenshot;
  if (!shot) return <ScreenPlaceholder variant={variant} />;
  return <Image src={shot.src} alt={shot.alt} fill sizes={variant === "phone" ? "260px" : "(min-width:1024px) 640px, 90vw"} className="object-cover object-top" />;
}

export default function Community() {
  return (
    <section id="comunidade" aria-labelledby="community-title" className="relative overflow-hidden py-24 sm:py-36">
      {/* Fundo de destaque */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(0,141,255,0.22),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
        <div className="grid-bg absolute inset-0" />
      </div>

      <div className="container-x relative">
        <div className="reveal mx-auto max-w-4xl text-center">
          <Badge>ACESSO VITALÍCIO À COMUNIDADE</Badge>
          <h2 id="community-title" className="mt-7 font-display text-[2rem] leading-[1.04] font-extrabold tracking-[-0.03em] text-balance uppercase sm:text-5xl lg:text-6xl">
            A mentoria termina. <span className="text-gradient-anim">Sua evolução continua.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Ao participar da mentoria, você também receberá <strong className="font-semibold text-snow">acesso vitalício à comunidade Marcha no Tráfego</strong>.
            Um ecossistema desenvolvido para profissionais que desejam continuar evoluindo, acompanhando as mudanças do mercado e tendo acesso a
            informações relevantes sobre tráfego pago e marketing digital.
          </p>
        </div>

        {/* Mockups */}
        <div className="reveal zoom relative mx-auto mt-16 max-w-5xl">
          <div aria-hidden className="absolute inset-x-10 top-10 bottom-0 rounded-[3rem] bg-blue/25 blur-[90px]" />
          {/* Notebook */}
          <div className="relative mx-auto w-[88%] sm:w-[80%]">
            <div className="rounded-t-2xl border border-snow/10 bg-[#0a1118] p-2 shadow-2xl shadow-black/70 sm:p-3">
              <div className="mb-2 flex items-center gap-1.5 px-1" aria-hidden>
                <span className="size-2 rounded-full bg-snow/15" /><span className="size-2 rounded-full bg-snow/15" /><span className="size-2 rounded-full bg-snow/15" />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line">
                <Screen variant="desktop" />
              </div>
            </div>
            <div aria-hidden className="mx-[-5%] h-3 rounded-b-xl bg-gradient-to-b from-[#1a2530] to-[#0a1118] sm:h-4" />
          </div>
          {/* Avisos flutuantes (decorativos) */}
          <div aria-hidden className="absolute -left-1 top-[12%] z-10 hidden animate-float sm:block">
            <div className="glow-card flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl shadow-black/60 backdrop-blur">
              <span className="icon-tile size-9 rounded-lg"><Megaphone className="size-4" /></span>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-cyan">NOVIDADE</p>
                <p className="text-xs text-snow">Atualização nas plataformas</p>
              </div>
            </div>
          </div>
          <div aria-hidden className="absolute left-[6%] bottom-[8%] z-10 hidden animate-float [animation-delay:-3s] sm:block">
            <div className="glow-card flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl shadow-black/60 backdrop-blur">
              <span className="icon-tile size-9 rounded-lg"><Bot className="size-4" /></span>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-cyan">INTELIGÊNCIA ARTIFICIAL</p>
                <p className="text-xs text-snow">Ferramentas e tendências</p>
              </div>
            </div>
          </div>
          {/* Smartphone */}
          <div className="absolute -bottom-6 right-0 w-[34%] max-w-[230px] animate-float sm:right-[2%] sm:w-[26%]">
            <div className="rounded-[1.8rem] border border-snow/15 bg-[#0a1118] p-1.5 shadow-2xl shadow-black/80 sm:rounded-[2.2rem] sm:p-2">
              <div className="relative aspect-[921/2000] overflow-hidden rounded-[1.4rem] border border-line sm:rounded-[1.8rem]">
                <Screen variant="phone" />
                {!siteConfig.community.phoneScreenshot ? <span aria-hidden className="absolute left-1/2 top-1.5 h-3.5 w-1/3 -translate-x-1/2 rounded-full bg-black" /> : null}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="reveal">
            <p className="font-display text-2xl leading-snug font-bold text-snow sm:text-3xl">
              O mercado digital muda constantemente. Por isso, <span className="text-gradient">permanecer atualizado é fundamental.</span>
            </p>
            <p className="mt-4 text-mist">Dentro da comunidade, você poderá acompanhar:</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {TOPICS.map(({ icon: Icon, t }, i) => (
              <li key={t} className="reveal spotlight glow-card group flex items-center gap-4 rounded-2xl p-4" style={{ "--d": `${(i % 2) * 70}ms` } as React.CSSProperties}>
                <span className="icon-tile size-10 rounded-lg transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon className="size-[18px]" aria-hidden /></span>
                <span className="text-[15px] leading-snug text-snow/90">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal glow-card mt-16 overflow-hidden rounded-3xl p-8 text-center sm:p-12">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,rgba(0,220,232,0.18),transparent_60%)]" />
          <p className="mx-auto max-w-3xl font-display text-xl leading-snug font-bold text-snow sm:text-3xl">
            Você não está entrando apenas em uma mentoria. <span className="text-gradient">Está entrando em um ecossistema de evolução profissional.</span>
          </p>
          <WhatsAppButton section="comunidade" className="mt-8 w-full sm:w-auto">
            QUERO FAZER PARTE DESSE ECOSSISTEMA
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
