import { Check, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/mentoria";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

const INCLUDED = [
  "60 dias de acompanhamento em grupo.",
  "Direcionamento estratégico.",
  "Conhecimento prático de mercado.",
  "Desenvolvimento profissional.",
  "Troca de experiências.",
  "Grupo de networking vitalício.",
  "Acesso vitalício ao app Marcha no Tráfego.",
  "Acesso vitalício à comunidade Marcha no Tráfego.",
  "Conexão com profissionais do mercado digital.",
];

export default function Offer() {
  return (
    <section id="participar" aria-labelledby="offer-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/20 blur-[160px]" />
      </div>
      <div className="container-x relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow">Faça parte</p>
          <h2 id="offer-title" className="h2 mt-5">
            O seu próximo nível <span className="text-gradient">começa aqui.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Mais do que aprender sobre tráfego pago, você terá a oportunidade de fazer parte de um ambiente de desenvolvimento profissional, estratégia e conexões.
          </p>
        </div>

        <div className="reveal zoom relative mx-auto mt-14 max-w-2xl">
          <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-cyan/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] p-[1.5px]">
          <div aria-hidden className="aurora-spin absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#00DCE8_60deg,#008DFF_120deg,transparent_180deg,transparent_360deg)]" />
          <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-[linear-gradient(180deg,#0E1922,#070C11)] p-7 sm:p-12">
            <div aria-hidden className="grid-bg absolute inset-0 opacity-50" />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Logo height={60} />
                {siteConfig.nextClass.label ? (
                  <span className="rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-cyan uppercase">{siteConfig.nextClass.label}</span>
                ) : null}
              </div>
              <h3 className="mt-8 font-display text-2xl leading-tight font-extrabold tracking-[-0.01em] uppercase sm:text-3xl">
                Mentoria Marcha no Tráfego <span className="text-gradient">em grupo</span>
              </h3>

              <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-mist uppercase">Tudo o que está incluso</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {INCLUDED.map((item, i) => (
                  <li key={item} className="reveal flex items-start gap-3" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-cyan to-blue text-ink">
                      <Check className="size-3" strokeWidth={3.5} aria-hidden />
                    </span>
                    <span className="text-[15px] leading-snug text-snow/90">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 rounded-2xl border border-line bg-snow/[0.03] p-5 text-center">
                <p className="text-[15px] text-snow">Entre em contato e conheça as condições para fazer parte da próxima turma.</p>
              </div>

              <WhatsAppButton section="oferta" className="mt-6 w-full">
                QUERO FAZER PARTE DA MENTORIA
              </WhatsAppButton>
              <p className="mt-4 flex items-center justify-center gap-2 text-sm text-mist">
                <MessageCircle className="size-4 text-cyan" aria-hidden />
                Atendimento diretamente pelo WhatsApp.
              </p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
