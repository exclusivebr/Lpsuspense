import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

export default function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(0,141,255,0.35),transparent_70%)]" />
        <div className="aurora absolute left-[35%] top-1/3 h-[380px] w-[380px] rounded-full bg-cyan/15 blur-[120px]" />
        <div className="aurora-slow absolute right-[20%] bottom-0 h-[420px] w-[420px] rounded-full bg-blue/20 blur-[130px]" />
        <div className="grid-bg absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
      </div>
      <div className="container-x relative text-center">
        <div className="reveal flex justify-center"><Logo height={96} className="drop-shadow-[0_0_40px_rgba(0,220,232,0.35)]" /></div>
        <h2 id="final-title" className="reveal mx-auto mt-10 max-w-4xl font-display text-[2rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance uppercase sm:text-5xl lg:text-6xl">
          O mercado não espera. <span className="text-gradient-anim">Sua evolução também não precisa esperar.</span>
        </h2>
        <p className="reveal mx-auto mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
          Dê o próximo passo na sua trajetória profissional. Tenha acompanhamento, desenvolva sua visão de mercado e faça parte de uma comunidade que busca evoluir constantemente.
        </p>
        <div className="reveal mt-10">
          <WhatsAppButton section="chamada_final" className="w-full sm:w-auto">
            QUERO ENTRAR PARA A MARCHA NO TRÁFEGO
          </WhatsAppButton>
        </div>
        <p className="reveal mt-14 font-display text-sm font-extrabold tracking-[0.24em] text-mist sm:text-base">
          AQUI NÃO TEM MÁGICA. <span className="text-gradient">TEM TRÁFEGO PESADO.</span>
        </p>
      </div>
    </section>
  );
}
