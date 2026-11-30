import { Briefcase, Building2, Handshake, Rocket, Sprout, UsersRound } from "lucide-react";
import SectionHeading from "./SectionHeading";

const CARDS = [
  { icon: Sprout, title: "Quer começar do zero", text: "Deseja entrar no mercado digital, mas ainda não sabe por onde começar." },
  { icon: Briefcase, title: "Já trabalha com tráfego pago", text: "Possui experiência, mas sente que precisa evoluir profissionalmente." },
  { icon: Handshake, title: "Quer conquistar mais clientes", text: "Deseja melhorar seu posicionamento, sua prospecção e sua capacidade comercial." },
  { icon: Building2, title: "É empresário ou empreendedor", text: "Quer entender melhor o marketing digital e desenvolver estratégias para seu negócio." },
  { icon: Rocket, title: "Quer construir uma carreira no digital", text: "Busca desenvolver habilidades profissionais e ampliar suas possibilidades de atuação." },
  { icon: UsersRound, title: "Está cansado de evoluir sozinho", text: "Quer ter direcionamento, acompanhamento e conexão com outros profissionais do mercado." },
];

export default function ForWhom() {
  return (
    <section aria-labelledby="forwhom-title" className="relative py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="container-x">
        <SectionHeading eyebrow="Para quem é" id="forwhom-title" title={<>Essa mentoria é para <span className="text-gradient">você que…</span></>} />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {CARDS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal spotlight glow-card glow-card-hover group p-6 sm:p-7" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <span className="icon-tile transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]"><Icon className="size-5" aria-hidden /></span>
              <h3 className="mt-5 font-display text-lg font-bold text-snow">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-mist">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
