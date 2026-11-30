import Image from "next/image";
import {
  Activity,
  BellRing,
  BookOpen,
  Gift,
  House,
  Infinity as InfinityIcon,
  MessagesSquare,
  Smartphone,
  UsersRound,
  Wrench,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/config/mentoria";
import Badge from "./Badge";
import WhatsAppButton from "./WhatsAppButton";

// Recursos que aparecem no menu do app Marcha no Tráfego
const LEFT = [
  { icon: BookOpen, title: "Atualizações", text: "Novidades do mercado digital e das plataformas de anúncios." },
  { icon: BellRing, title: "Avisos e notificações", text: "Saiba primeiro o que importa para as suas campanhas." },
  { icon: Activity, title: "Meta Status", text: "Acompanhe o status das plataformas da Meta." },
  { icon: Wrench, title: "Ferramentas", text: "Recursos para o dia a dia de quem gerencia tráfego." },
];
const RIGHT = [
  { icon: UsersRound, title: "Networking", text: "Conexão direta com gestores e profissionais do digital." },
  { icon: Gift, title: "Conteúdos", text: "Materiais para você continuar evoluindo depois da mentoria." },
  { icon: House, title: "Comece por aqui", text: "Direcionamento desde o primeiro acesso." },
  { icon: MessagesSquare, title: "WhatsApp e Discord", text: "A comunidade conectada nos canais que você já usa." },
];

function Feature({ icon: Icon, title, text, side, i }: { icon: typeof BookOpen; title: string; text: string; side: "left" | "right"; i: number }) {
  return (
    <li
      className={`reveal ${side === "left" ? "from-left lg:text-right" : "from-right"} spotlight glow-card group relative flex items-start gap-4 rounded-2xl p-4 sm:p-5 ${
        side === "left" ? "lg:flex-row-reverse" : ""
      }`}
      style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
    >
      <span className="icon-tile size-11 rounded-xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]">
        <Icon className="size-5" aria-hidden />
      </span>
      <div>
        <h3 className="font-display text-[15px] font-bold text-snow">{title}</h3>
        <p className="mt-1 text-[13.5px] leading-snug text-mist">{text}</p>
      </div>
      {/* Conector até o celular (desktop) */}
      <span
        aria-hidden
        className={`absolute top-1/2 hidden h-px w-10 bg-gradient-to-r xl:block ${
          side === "left" ? "-right-10 from-cyan/50 to-transparent" : "-left-10 from-transparent to-cyan/50"
        }`}
      />
    </li>
  );
}

export default function AppShowcase() {
  const shot = siteConfig.community.phoneScreenshot;
  return (
    <section id="app" aria-labelledby="app-title" className="relative overflow-hidden py-24 sm:py-32">
      {/* Fundo de alto destaque */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#05090D,#071421_45%,#05090D)]" />
        <div className="aurora absolute left-1/2 top-1/3 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-blue/25 blur-[150px]" />
        <div className="aurora-slow absolute left-[20%] bottom-0 h-[380px] w-[380px] rounded-full bg-cyan/15 blur-[120px]" />
        <div className="grid-bg absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
      </div>

      <div className="container-x relative">
        <div className="reveal mx-auto max-w-4xl text-center">
          <Badge>ACESSO VITALÍCIO AO APP</Badge>
          <h2 id="app-title" className="mt-7 font-display text-[2.1rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance uppercase sm:text-5xl lg:text-[4rem]">
            O app Marcha no Tráfego é seu. <span className="text-gradient-anim">Para sempre.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Ao entrar na mentoria, você recebe <strong className="font-semibold text-snow">acesso vitalício ao app Marcha no Tráfego</strong>: atualizações do
            mercado, avisos, networking, ferramentas e conteúdos reunidos na palma da sua mão. A mentoria dura 60 dias.{" "}
            <strong className="font-semibold text-snow">O app fica com você.</strong>
          </p>
        </div>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
          <ul className="order-2 grid gap-3 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
            {LEFT.map((f, i) => (
              <Feature key={f.title} {...f} side="left" i={i} />
            ))}
          </ul>

          {/* Celular com o app */}
          <div className="reveal zoom order-1 mx-auto lg:order-2">
            <div className="relative">
              {/* Órbita girando */}
              <div aria-hidden className="absolute left-1/2 top-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 sm:size-[520px]">
                <div className="absolute inset-0 rounded-full border border-dashed border-cyan/20 [animation:spin_40s_linear_infinite]">
                  <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_20px_#00DCE8]" />
                  <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-blue shadow-[0_0_16px_#008DFF]" />
                </div>
                <div className="absolute inset-12 rounded-full border border-cyan/10 [animation:spin_28s_linear_infinite_reverse]">
                  <span className="absolute top-1/2 -right-1 size-2 rounded-full bg-cyan/80" />
                </div>
              </div>
              <div aria-hidden className="absolute inset-0 -z-0 scale-110 rounded-[3rem] bg-cyan/25 blur-[70px]" />

              <div className="relative w-[250px] animate-float sm:w-[290px]">
                <div className="rounded-[2.6rem] border border-snow/15 bg-[linear-gradient(160deg,#1c2833,#0a1118)] p-2.5 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(0,220,232,0.15)]">
                  <div className="relative aspect-[921/2000] overflow-hidden rounded-[2.1rem] bg-ink">
                    {shot ? (
                      <Image src={shot.src} alt={shot.alt} fill sizes="290px" className="object-cover object-top" />
                    ) : (
                      <div className="grid h-full place-items-center text-mist"><Smartphone className="size-10" aria-hidden /></div>
                    )}
                    <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08),transparent_35%)]" />
                  </div>
                </div>
                {/* Selos flutuantes */}
                <div aria-hidden className="pop absolute -left-10 top-[18%] sm:-left-16" style={{ "--d2": "500ms" } as React.CSSProperties}>
                  <div className="glow-card flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-2xl shadow-black/60 backdrop-blur">
                    <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-cyan to-blue text-ink"><InfinityIcon className="size-4" strokeWidth={2.6} /></span>
                    <div className="leading-tight">
                      <p className="font-display text-xs font-extrabold text-snow">VITALÍCIO</p>
                      <p className="text-[10px] text-mist">sem prazo para acabar</p>
                    </div>
                  </div>
                </div>
                <div aria-hidden className="pop absolute -right-8 bottom-[22%] sm:-right-14" style={{ "--d2": "800ms" } as React.CSSProperties}>
                  <div className="glow-card flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-2xl shadow-black/60 backdrop-blur">
                    <span className="relative grid size-8 place-items-center rounded-lg bg-cyan/15 text-cyan">
                      <BellRing className="size-4" />
                      <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-cyan">
                        <span className="absolute inset-0 animate-ping rounded-full bg-cyan" />
                      </span>
                    </span>
                    <div className="leading-tight">
                      <p className="font-display text-xs font-extrabold text-snow">NOVA ATUALIZAÇÃO</p>
                      <p className="text-[10px] text-mist">direto no seu celular</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ul className="order-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {RIGHT.map((f, i) => (
              <Feature key={f.title} {...f} side="right" i={i} />
            ))}
          </ul>
        </div>

        {/* Faixa de argumentos */}
        <ul className="reveal mt-16 grid gap-px overflow-hidden rounded-3xl border border-cyan/25 bg-cyan/15 sm:grid-cols-3">
          {[
            { icon: InfinityIcon, t: "Acesso vitalício", d: "Continua seu depois dos 60 dias." },
            { icon: Smartphone, t: "Na palma da mão", d: "Tudo reunido em um só lugar." },
            { icon: Zap, t: "Sempre atualizado", d: "Acompanhe as mudanças do mercado." },
          ].map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex items-center gap-4 bg-ink/90 p-6">
              <span className="icon-tile"><Icon className="size-5" aria-hidden /></span>
              <div>
                <p className="font-display text-base font-extrabold tracking-[-0.01em] text-snow uppercase">{t}</p>
                <p className="text-sm text-mist">{d}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="reveal mt-12 flex flex-col items-center text-center">
          <WhatsAppButton section="app_vitalicio" className="w-full sm:w-auto">
            QUERO MEU ACESSO VITALÍCIO AO APP
          </WhatsAppButton>
          <p className="mt-4 text-sm text-mist">O acesso ao app está incluso na Mentoria Marcha no Tráfego em Grupo.</p>
        </div>
      </div>
    </section>
  );
}
