import { BookOpenCheck, Briefcase, Handshake, Lightbulb, MessagesSquare, Repeat2, UsersRound, Waypoints } from "lucide-react";
import Badge from "./Badge";
import SectionHeading from "./SectionHeading";

const BENEFITS = [
  { icon: UsersRound, t: "Conexão com outros gestores de tráfego." },
  { icon: MessagesSquare, t: "Compartilhamento de experiências." },
  { icon: Repeat2, t: "Troca de estratégias." },
  { icon: Handshake, t: "Possibilidade de novas parcerias." },
  { icon: Lightbulb, t: "Discussões sobre o mercado digital." },
  { icon: Briefcase, t: "Oportunidades de negócios." },
  { icon: Waypoints, t: "Desenvolvimento de relacionamentos profissionais." },
  { icon: BookOpenCheck, t: "Aprendizado coletivo." },
];

/** Constelação de conexões (decorativa) */
function NetworkGraphic() {
  const nodes = [
    [200, 200, 14], [90, 110, 7], [320, 90, 8], [340, 260, 7], [110, 310, 8], [230, 60, 5], [40, 220, 5], [270, 340, 5], [360, 170, 5], [150, 40, 4],
  ] as const;
  const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [1, 6], [4, 6], [3, 7], [4, 7], [2, 8], [3, 8], [1, 9], [5, 9], [0, 8]];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="node" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#00DCE8" />
          <stop offset="1" stopColor="#008DFF" />
        </radialGradient>
      </defs>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="rgba(0,220,232,.28)" strokeWidth="1.2" strokeDasharray="4 5" className="animate-dash" />
      ))}
      {edges.slice(0, 8).map(([a, b], i) => (
        <circle key={`s${i}`} r="2.5" fill="#F5F7FA">
          <animateMotion dur={`${2.6 + (i % 4) * 0.7}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" path={`M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`} />
        </circle>
      ))}
      {nodes.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r * 2.4} fill="rgba(0,220,232,.1)" className="node-pulse" style={{ "--i": i } as React.CSSProperties} />
          <circle cx={x} cy={y} r={r} fill="url(#node)" />
        </g>
      ))}
    </svg>
  );
}

export default function Networking() {
  return (
    <section id="networking" aria-labelledby="net-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute right-[-15%] top-1/4 h-[520px] w-[520px] rounded-full bg-cyan/10 blur-[140px]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <div className="reveal mb-6"><Badge>ACESSO VITALÍCIO</Badge></div>
          <SectionHeading align="left" eyebrow="Grupo de networking vitalício" id="net-title" title={<>As conexões certas podem <span className="text-gradient">mudar o rumo</span> da sua carreira.</>}>
            <p>No mercado digital, conhecimento é fundamental. Mas estar conectado às pessoas certas também faz toda a diferença.</p>
            <p className="mt-4">
              Ao participar da Mentoria Marcha no Tráfego, você terá <strong className="font-semibold text-snow">acesso vitalício ao nosso grupo de networking</strong>,
              um ambiente criado para conectar gestores de tráfego, empreendedores e profissionais do mercado digital.
            </p>
            <p className="mt-4">Mesmo após o encerramento dos 60 dias de acompanhamento, você continuará fazendo parte desse ambiente.</p>
          </SectionHeading>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, t }, i) => (
              <li key={t} className="reveal group flex items-start gap-3 rounded-xl border border-line bg-navy/50 px-4 py-3.5 transition-colors duration-300 hover:border-cyan/40 hover:bg-navy" style={{ "--d": `${(i % 2) * 70}ms` } as React.CSSProperties}>
                <Icon className="mt-0.5 size-[18px] shrink-0 text-cyan transition-transform duration-300 group-hover:scale-125" aria-hidden />
                <span className="text-[15px] leading-snug text-snow/90">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal zoom relative">
          <div className="glow-card relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-[2rem] p-6">
            <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
            <NetworkGraphic />
          </div>
          <figure className="glow-card relative z-10 mx-auto -mt-16 w-[92%] max-w-[440px] rounded-2xl p-6 shadow-2xl shadow-black/60 backdrop-blur sm:p-7">
            <blockquote className="font-display text-lg leading-snug font-bold text-snow sm:text-xl">
              A mentoria tem duração de 60 dias. <span className="text-gradient">Suas conexões podem durar uma vida inteira.</span>
            </blockquote>
          </figure>
        </div>
      </div>
    </section>
  );
}
