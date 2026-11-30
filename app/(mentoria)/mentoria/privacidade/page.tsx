import type { Metadata } from "next";
import LegalPage from "@/components/mentoria/LegalPage";
import { siteConfig } from "@/config/mentoria";

export const metadata: Metadata = { title: "Política de Privacidade | Marcha no Tráfego", robots: { index: false } };

// Texto-base: revise com a sua assessoria jurídica antes de publicar.
export default function Privacidade() {
  return (
    <LegalPage title="Política de Privacidade">
      <p>Esta política explica como a {siteConfig.brand.name} e a {siteConfig.brand.agency} tratam os dados de quem visita a página da Mentoria Marcha no Tráfego, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).</p>
      <h2>Quais dados coletamos</h2>
      <p>Esta página não possui formulários de cadastro. Coletamos apenas dados de navegação, como páginas visitadas, cliques em botões, profundidade de rolagem, dispositivo, navegador e parâmetros de origem da visita (por exemplo, utm_source e identificadores de clique de anúncios).</p>
      <p>Quando você clica em um botão de contato, é direcionado ao WhatsApp. A conversa é tratada pelo WhatsApp e pela nossa equipe somente para responder à sua solicitação.</p>
      <h2>Cookies e ferramentas de terceiros</h2>
      <p>Com o seu consentimento, podemos utilizar ferramentas de medição e publicidade, como Google Tag Manager, Google Analytics, Google Ads, Meta Pixel e TikTok Pixel. Você pode aceitar, recusar ou alterar sua escolha a qualquer momento pelo link “Preferências de cookies”, no rodapé da página.</p>
      <h2>Finalidades</h2>
      <ul>
        <li>Medir a audiência e o desempenho da página;</li>
        <li>Entender quais canais trazem visitantes;</li>
        <li>Exibir anúncios mais relevantes, quando autorizado.</li>
      </ul>
      <h2>Seus direitos</h2>
      <p>Você pode solicitar acesso, correção, anonimização, portabilidade ou exclusão dos seus dados, além de revogar o consentimento, entrando em contato pelos canais oficiais informados na página.</p>
      <h2>Atualizações</h2>
      <p>Esta política pode ser atualizada periodicamente. A versão vigente estará sempre disponível nesta página.</p>
    </LegalPage>
  );
}
