import { siteConfig } from "@/config/mentoria";
import About from "@/components/mentoria/About";
import BenefitsBar from "@/components/mentoria/BenefitsBar";
import Community from "@/components/mentoria/Community";
import Comparison from "@/components/mentoria/Comparison";
import ConsentBanner from "@/components/mentoria/ConsentBanner";
import Differentials from "@/components/mentoria/Differentials";
import Faq from "@/components/mentoria/Faq";
import { FAQ } from "@/components/mentoria/faq-data";
import FinalCta from "@/components/mentoria/FinalCta";
import FloatingWhatsApp from "@/components/mentoria/FloatingWhatsApp";
import Footer from "@/components/mentoria/Footer";
import ForWhom from "@/components/mentoria/ForWhom";
import Header from "@/components/mentoria/Header";
import AppShowcase from "@/components/mentoria/AppShowcase";
import Hero from "@/components/mentoria/Hero";
import Marquee from "@/components/mentoria/Marquee";
import Mentor from "@/components/mentoria/Mentor";
import Networking from "@/components/mentoria/Networking";
import Offer from "@/components/mentoria/Offer";
import PageEffects from "@/components/mentoria/PageEffects";
import Pillars from "@/components/mentoria/Pillars";
import Results from "@/components/mentoria/Results";

export default function MentoriaPage() {
  // A seção de resultados fica oculta até existirem materiais reais no arquivo de configuração.
  const showResults = siteConfig.results.length > 0 || siteConfig.testimonials.length > 0;
  const url = `${siteConfig.siteUrl}${siteConfig.path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.brand.name,
        url,
        sameAs: [siteConfig.mentor.instagram.url],
        founder: { "@type": "Person", name: siteConfig.mentor.name, jobTitle: "CEO da Agência Mantovam" },
      },
      { "@type": "WebPage", name: siteConfig.seo.title, description: siteConfig.seo.description, url, inLanguage: "pt-BR" },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:text-ink">
        Pular para o conteúdo
      </a>
      <Header showResults={showResults} />
      <main id="conteudo">
        <Hero />
        <BenefitsBar />
        <div className="overflow-hidden pt-20 pb-2 sm:pt-24">
          <Marquee />
        </div>
        <About />
        <ForWhom />
        <Pillars />
        <Networking />
        <Community />
        <AppShowcase />
        <Differentials />
        <Mentor />
        {showResults ? <Results /> : null}
        <Comparison />
        <Offer />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ConsentBanner />
      <PageEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
