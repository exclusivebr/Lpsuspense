import type { Metadata } from "next";
import LegalPage from "@/components/mentoria/LegalPage";
import { siteConfig } from "@/config/mentoria";

export const metadata: Metadata = { title: "Termos de Uso | Marcha no Tráfego", robots: { index: false } };

// Texto-base: revise com a sua assessoria jurídica antes de publicar.
export default function Termos() {
  return (
    <LegalPage title="Termos de Uso">
      <p>Ao acessar esta página, você concorda com os termos abaixo.</p>
      <h2>Finalidade da página</h2>
      <p>Esta página apresenta a Mentoria Marcha no Tráfego em Grupo, conduzida por {siteConfig.mentor.name}. As condições de participação são informadas diretamente pela nossa equipe pelo WhatsApp.</p>
      <h2>Natureza educacional</h2>
      <p>O programa possui finalidade educacional e não garante ganhos financeiros. Os resultados variam conforme a aplicação das estratégias, dedicação, investimento, experiência e condições de mercado de cada participante.</p>
      <h2>Propriedade intelectual</h2>
      <p>Marcas, textos, imagens e demais conteúdos desta página pertencem à {siteConfig.brand.name} e à {siteConfig.brand.agency}, e não podem ser reproduzidos sem autorização.</p>
      <h2>Links externos</h2>
      <p>Esta página contém links para serviços de terceiros, como WhatsApp e Instagram, que possuem seus próprios termos e políticas.</p>
      <h2>Contato</h2>
      <p>Dúvidas sobre estes termos podem ser enviadas pelos canais oficiais informados na página.</p>
    </LegalPage>
  );
}
