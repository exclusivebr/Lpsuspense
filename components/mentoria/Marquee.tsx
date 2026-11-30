import { Asterisk } from "lucide-react";

const WORDS = [
  "Tráfego pago",
  "Estratégia",
  "Gestão de campanhas",
  "Análise de dados",
  "Inteligência artificial",
  "Posicionamento",
  "Networking",
  "Marketing digital",
  "Visão de negócio",
  "Comunidade",
];

/** Faixa contínua com os temas da mentoria. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {WORDS.map((w) => (
        <li key={w} className="flex items-center gap-6 px-3 sm:gap-8 sm:px-4">
          <span className="font-display text-lg font-bold tracking-[-0.01em] whitespace-nowrap text-snow/80 uppercase sm:text-2xl">{w}</span>
          <Asterisk className="size-5 text-cyan" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee relative -rotate-1 border-y border-cyan/20 bg-[linear-gradient(90deg,rgba(0,220,232,0.06),rgba(0,141,255,0.1),rgba(0,220,232,0.06))] py-4 sm:py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-32" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-32" aria-hidden />
      <div className="overflow-hidden">
        <div className="marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
