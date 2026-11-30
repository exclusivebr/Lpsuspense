import { BrainCircuit, Compass, LineChart } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="a-mentoria" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading align="left" eyebrow="A mentoria" id="about-title" title={<>Muito mais do que um curso. <span className="text-gradient">Um acompanhamento</span> para sua evolução.</>} />
          <ul className="reveal mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3" aria-label="Foco da mentoria">
            {[
              { icon: BrainCircuit, t: "Pensar como gestor" },
              { icon: LineChart, t: "Decidir com dados" },
              { icon: Compass, t: "Visão estratégica" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-3 rounded-2xl border border-line bg-navy/60 px-4 py-3.5">
                <Icon className="size-5 shrink-0 text-cyan" aria-hidden />
                <span className="text-sm font-medium text-snow">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-mist sm:text-lg">
          <p className="reveal">
            A Mentoria Marcha no Tráfego foi criada para quem deseja <strong className="font-semibold text-snow">entrar no mercado digital</strong> ou{" "}
            <strong className="font-semibold text-snow">elevar seu nível como gestor de tráfego pago</strong>.
          </p>
          <p className="reveal">
            Durante 60 dias, você fará parte de um ambiente de aprendizado, acompanhamento estratégico, troca de experiências e desenvolvimento
            profissional.
          </p>
          <p className="reveal">O objetivo não é simplesmente ensinar você a apertar botões dentro de uma plataforma de anúncios.</p>
          <p className="reveal text-snow">
            É ensinar você a pensar como um gestor de tráfego, tomar decisões baseadas em dados, identificar oportunidades e desenvolver uma visão
            estratégica sobre o mercado digital.
          </p>
          <p className="reveal">
            Independentemente do seu nível de experiência, a proposta é ajudar você a entender onde está, identificar o que precisa melhorar e ter
            mais clareza sobre seus próximos passos.
          </p>
          <p className="reveal">
            Aqui, você terá contato com a realidade do mercado e com o conhecimento de quem trabalha diariamente com tráfego pago.
          </p>

          <blockquote className="reveal glow-card mt-8 rounded-2xl p-6 sm:p-8">
            <span aria-hidden className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full bg-gradient-to-b from-cyan to-blue" />
            <p className="font-display text-xl leading-snug font-bold text-snow sm:text-2xl">
              Você não precisa descobrir tudo sozinho. <span className="text-gradient">Tenha ao seu lado quem já percorreu esse caminho.</span>
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
