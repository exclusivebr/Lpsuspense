import { Award, BarChart3, Building2, GraduationCap, Rocket, UsersRound } from "lucide-react";
import { siteConfig } from "@/config/mentoria";
import InstagramButton from "./InstagramButton";
import MentorPhoto from "./MentorPhoto";
import SectionHeading from "./SectionHeading";

const HIGHLIGHTS = [
  { icon: Building2, t: "CEO da Agência Mantovam, fundada em 2019." },
  { icon: BarChart3, t: "Especialista em gestão de tráfego pago." },
  { icon: Award, t: "Experiência em operações digitais de grande volume." },
  { icon: UsersRound, t: "Fundador da comunidade Marcha no Tráfego." },
  { icon: Rocket, t: "Empreendedor digital." },
  { icon: GraduationCap, t: "Mentor de profissionais do mercado digital." },
];

export default function Mentor() {
  const { mentor } = siteConfig;
  const photo = mentor.aboutPhoto ?? mentor.heroPhoto;
  return (
    <section id="seu-mentor" aria-labelledby="mentor-title" className="relative overflow-hidden bg-navy py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-blue/15 blur-[150px]" />
      <div className="container-x relative">
        <SectionHeading eyebrow="Seu mentor" id="mentor-title" title={<>Aprenda com quem vive o <span className="text-gradient">tráfego pago</span> na prática.</>} />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Foto */}
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <div className="relative mx-auto max-w-[460px]">
              <div aria-hidden className="absolute inset-6 rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_20%,rgba(0,141,255,0.6),transparent_70%)] blur-2xl" />
              <div className="glow-card relative aspect-[3/4] overflow-hidden rounded-[2rem]">
                <MentorPhoto photo={photo} sizes="(min-width:1024px) 40vw, 90vw" />
                {/* Leve tom azul para integrar a foto à identidade visual */}
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,transparent_40%,rgba(0,141,255,0.18))] mix-blend-multiply" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(5,9,13,0.92))]" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-display text-xl font-extrabold tracking-[0.02em] text-snow">LUIS FERNANDO MANTOVAM</p>
                  <p className="mt-1.5 text-[13px] leading-snug text-mist">
                    Gestor de Tráfego Pago <span className="text-cyan/60">|</span> CEO da Agência Mantovam <span className="text-cyan/60">|</span> Fundador da Marcha no Tráfego
                  </p>
                </div>
              </div>
            </div>

            {mentor.stats.length > 0 ? (
              <dl className="mx-auto mt-5 grid max-w-[460px] grid-cols-2 gap-3">
                {mentor.stats.map((s) => (
                  <div key={s.label} className="glow-card rounded-2xl p-4">
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block font-display text-2xl font-extrabold text-gradient">{s.value}</span>
                      <span className="mt-1 block text-xs leading-snug text-mist">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          {/* Texto */}
          <div>
            <div className="space-y-5 text-base leading-relaxed text-mist sm:text-[17px]">
              <p className="reveal text-snow">
                Sou <strong className="font-semibold">Luis Fernando Mantovam</strong>, gestor de tráfego pago, empreendedor digital e fundador da Agência Mantovam, criada em 2019.
              </p>
              <p className="reveal">Ao longo da minha trajetória, desenvolvi experiência na gestão de campanhas, estratégias de aquisição de clientes, análise de dados e crescimento de operações digitais.</p>
              <p className="reveal">Atuando diretamente no mercado, adquiri experiência em operações de grande volume, trabalhando com diferentes projetos, negócios e estratégias de marketing digital.</p>
              <p className="reveal">Minha trajetória foi construída na prática, enfrentando os desafios do mercado, testando estratégias, analisando resultados e buscando constantemente novas formas de evoluir.</p>
              <p className="reveal">Com o passar dos anos, percebi que muitas pessoas desejam entrar no mercado digital, mas não sabem por onde começar. Outras já trabalham com tráfego pago, mas encontram dificuldades para alcançar o próximo nível profissional.</p>
              <p className="reveal text-snow">Foi pensando nessas pessoas que nasceu a Marcha no Tráfego.</p>
              <p className="reveal">Minha missão é compartilhar conhecimento, experiências e estratégias que adquiri ao longo da minha trajetória, ajudando outros profissionais a desenvolverem suas próprias habilidades e construírem seus caminhos no mercado digital.</p>
              <div className="reveal border-l-2 border-cyan/60 pl-5">
                <p className="text-snow">Não acredito em fórmulas mágicas ou promessas de dinheiro fácil.</p>
                <p className="mt-2 font-semibold text-snow">Acredito em conhecimento, estratégia, execução, consistência e análise de resultados.</p>
              </div>
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Destaques do mentor">
              {HIGHLIGHTS.map(({ icon: Icon, t }, i) => (
                <li key={t} className="reveal flex items-start gap-3 rounded-xl border border-line bg-ink/50 px-4 py-3.5" style={{ "--d": `${(i % 2) * 70}ms` } as React.CSSProperties}>
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-cyan" aria-hidden />
                  <span className="text-[15px] leading-snug text-snow/90">{t}</span>
                </li>
              ))}
            </ul>

            <div className="reveal mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <InstagramButton section="seu_mentor">CONHEÇA MAIS SOBRE MANTOVAM</InstagramButton>
              <p className="font-display text-lg font-extrabold tracking-[-0.01em] uppercase text-snow">
                Aqui não tem mágica. <span className="text-gradient">Tem tráfego pesado.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
