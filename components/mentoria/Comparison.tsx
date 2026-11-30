import { CircleCheck, CircleMinus } from "lucide-react";
import SectionHeading from "./SectionHeading";

const ROWS = [
  ["Informações dispersas", "Direcionamento estratégico"],
  ["Aprendizado isolado", "Acompanhamento em grupo"],
  ["Dificuldade para identificar erros", "Troca de experiências"],
  ["Networking limitado", "Networking vitalício"],
  ["Dificuldade para acompanhar o mercado", "Comunidade vitalícia"],
  ["Falta de direcionamento", "60 dias de acompanhamento"],
  ["Poucas conexões profissionais", "Ecossistema de profissionais"],
  ["Conteúdo espalhado e desatualizado", "App Marcha no Tráfego vitalício"],
];

export default function Comparison() {
  return (
    <section aria-labelledby="compare-title" className="relative py-24 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Comparação" id="compare-title" title={<>Continuar tentando sozinho ou <span className="text-gradient">evoluir com direcionamento?</span></>} />

        <div className="relative mx-auto mt-14 max-w-4xl">
          <table className="w-full table-fixed border-separate border-spacing-0 text-left">
            <caption className="sr-only">Comparação entre evoluir sozinho e participar da Mentoria Marcha no Tráfego</caption>
            <thead>
              <tr>
                <th scope="col" className="w-1/2 px-3 pb-4 font-display text-xs font-bold tracking-[0.14em] text-mist uppercase sm:px-6 sm:text-sm">Evoluindo sozinho</th>
                <th scope="col" className="w-1/2 rounded-t-2xl border-x border-t border-cyan/50 bg-cyan/[0.07] px-3 pt-5 pb-4 font-display text-xs font-bold tracking-[0.14em] text-cyan uppercase shadow-[0_-10px_40px_-20px_rgba(0,220,232,0.8)] sm:px-6 sm:text-sm">
                  Mentoria Marcha no Tráfego
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([a, b], i) => {
                const last = i === ROWS.length - 1;
                return (
                  <tr key={a} className="reveal" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                    <td className={`border-t border-line px-3 py-4 align-middle sm:px-6 ${last ? "border-b" : ""}`}>
                      <span className="flex items-start gap-2.5 text-sm text-mist sm:text-[15px]">
                        <CircleMinus className="mt-0.5 size-[18px] shrink-0 text-mist/50" aria-hidden />
                        {a}
                      </span>
                    </td>
                    <td className={`border-x border-t border-cyan/50 border-t-cyan/15 bg-cyan/[0.07] px-3 py-4 align-middle sm:px-6 ${last ? "rounded-b-2xl border-b border-b-cyan/50 shadow-[0_20px_40px_-20px_rgba(0,220,232,0.7)]" : ""}`}>
                      <span className="flex items-start gap-2.5 text-sm font-semibold text-snow sm:text-[15px]">
                        <CircleCheck className="pop mt-0.5 size-[18px] shrink-0 text-cyan" style={{ "--d2": `${i * 90 + 350}ms` } as React.CSSProperties} aria-hidden />
                        {b}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
