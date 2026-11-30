/**
 * ============================================================
 *  CONFIGURAÇÃO CENTRAL — MENTORIA MARCHA NO TRÁFEGO EM GRUPO
 * ============================================================
 *
 * Tudo o que você precisa editar na landing page está aqui:
 * WhatsApp, logo, fotos, Instagram, resultados, depoimentos,
 * imagens da comunidade, próxima turma e rastreamento.
 *
 * Imagens: coloque os arquivos em /public/mentoria/ (de preferência .webp)
 * e informe o caminho começando por "/mentoria/...". O Next.js otimiza e
 * entrega em WebP/AVIF automaticamente, com lazy loading.
 *
 * Valores com process.env.* podem ser trocados por variáveis de ambiente
 * na Vercel sem mexer no código (faça Redeploy depois de mudar).
 */

export type ImageAsset = {
  /** Caminho em /public, ex.: "/mentoria/mentor.webp" */
  src: string;
  /** Texto alternativo (acessibilidade e SEO) */
  alt: string;
  width: number;
  height: number;
};

export type ResultItem = {
  image: ImageAsset;
  /** Categoria exibida no card */
  category:
    | "Faturamento"
    | "Resultado de campanha"
    | "Gerenciador de anúncios"
    | "Investimento em mídia"
    | "Case de cliente";
  /** Legenda curta e verdadeira */
  caption?: string;
};

export type Testimonial = {
  /** Nome real e autorizado */
  name: string;
  /** Ex.: "Aluno da mentoria" ou "Cliente da Agência Mantovam" */
  role: string;
  type: "aluno" | "cliente";
  /** Depoimento em texto (opcional se houver imagem) */
  quote?: string;
  /** Print ou foto do depoimento (opcional) */
  image?: ImageAsset;
};

export type MentorStat = {
  /** Ex.: "R$ 10 mi+" — use somente números reais e comprováveis */
  value: string;
  /** Ex.: "em faturamento gerenciado" */
  label: string;
};

const env = (v: string | undefined, fallback = "") => (v && v.trim() ? v.trim() : fallback);

export const siteConfig = {
  /** URL pública do site (usada em SEO e Open Graph). Sem barra no final. */
  siteUrl: env(process.env.NEXT_PUBLIC_SITE_URL, "https://marchanotrafego.com.br"),
  /** Caminho da página */
  path: "/mentoria",

  seo: {
    title: "Mentoria Marcha no Tráfego | 60 Dias de Acompanhamento com Mantovam",
    description:
      "Eleve seu nível no tráfego pago com 60 dias de acompanhamento em grupo, networking vitalício e acesso permanente à comunidade Marcha no Tráfego.",
    // Imagem de compartilhamento (WhatsApp/Facebook): gerada automaticamente em
    // app/(mentoria)/mentoria/opengraph-image.tsx. Para usar uma arte própria, apague
    // esse arquivo e salve a imagem como app/(mentoria)/mentoria/opengraph-image.jpg (1200x630).
  },

  /* ---------------------------------------------------------- */
  /*  WHATSAPP — todos os botões de conversão usam este número   */
  /* ---------------------------------------------------------- */
  whatsapp: {
    /** Só dígitos: 55 + DDD + número. Ex.: "5511999999999" */
    number: env(process.env.NEXT_PUBLIC_MENTORIA_WHATSAPP_NUMBER, "55SEUNUMERO"),
    message:
      "Olá! Vim pela página da Mentoria Marcha no Tráfego e gostaria de saber mais sobre os 60 dias de acompanhamento em grupo, benefícios, valores e condições para participar.",
  },

  /* ---------------------------------------------------------- */
  /*  MARCA                                                       */
  /* ---------------------------------------------------------- */
  brand: {
    name: "Marcha no Tráfego",
    slogan: "AQUI NÃO TEM MÁGICA. TEM TRÁFEGO PESADO.",
    /** Logo oficial (horizontal, fundo transparente). Enquanto for null,
     *  é exibida uma marca tipográfica provisória. */
    logo: { src: "/mentoria/logo.webp", alt: "Marcha no Tráfego", width: 948, height: 464 } as ImageAsset | null,
    agency: "Agência Mantovam",
    agencyUrl: "" as string,
  },

  /* ---------------------------------------------------------- */
  /*  MENTOR                                                      */
  /* ---------------------------------------------------------- */
  mentor: {
    name: "Luis Fernando Mantovam",
    /** Foto principal (hero). Recomendado: vertical 4:5, fundo escuro, ~1200x1500. */
    heroPhoto: null as ImageAsset | null,
    /** Foto da seção "Seu mentor". Se null, usa a mesma do hero. */
    aboutPhoto: { src: "/mentoria/mentor.webp", alt: "Luis Fernando Mantovam, gestor de tráfego pago e fundador da Marcha no Tráfego", width: 1200, height: 1600 } as ImageAsset | null,
    instagram: {
      handle: "@mantovam_",
      url: "https://www.instagram.com/mantovam_/",
    },
    /** Indicadores reais e comprováveis (faturamento gerenciado, investimento
     *  em anúncios, anos de experiência...). Ficam ocultos enquanto vazios. */
    stats: [] as MentorStat[],
  },

  /* ---------------------------------------------------------- */
  /*  COMUNIDADE (screenshots oficiais do aplicativo)             */
  /* ---------------------------------------------------------- */
  community: {
    /** Screenshot vertical do app (celular). Recomendado 1170x2532. */
    phoneScreenshot: { src: "/mentoria/app-celular.webp", alt: "Menu do app Marcha no Tráfego com atualizações, avisos, networking, Meta Status e grupo do WhatsApp", width: 921, height: 2000 } as ImageAsset | null,
    /** Screenshot horizontal (computador). Recomendado 1920x1200. */
    desktopScreenshot: null as ImageAsset | null,
  },

  /* ---------------------------------------------------------- */
  /*  RESULTADOS E DEPOIMENTOS                                    */
  /*  A seção "Resultados" só aparece quando houver ao menos um   */
  /*  item abaixo. Use apenas materiais reais e autorizados.      */
  /* ---------------------------------------------------------- */
  results: [] as ResultItem[],
  testimonials: [] as Testimonial[],

  /* ---------------------------------------------------------- */
  /*  PRÓXIMA TURMA                                               */
  /*  Texto opcional exibido no card de oferta. Use apenas        */
  /*  informações confirmadas (sem escassez fictícia).            */
  /* ---------------------------------------------------------- */
  nextClass: {
    /** Ex.: "Próxima turma: inscrições abertas". Vazio = oculto. */
    label: "",
  },

  /* ---------------------------------------------------------- */
  /*  LINKS LEGAIS                                                */
  /* ---------------------------------------------------------- */
  legal: {
    privacyUrl: "/mentoria/privacidade",
    termsUrl: "/mentoria/termos",
    /** Razão social / CNPJ (opcional, aparece no rodapé) */
    company: "",
  },

  /* ---------------------------------------------------------- */
  /*  RASTREAMENTO — deixe vazio o que não for usar               */
  /* ---------------------------------------------------------- */
  tracking: {
    /** Google Tag Manager, ex.: "GTM-XXXXXXX" */
    gtmId: env(process.env.NEXT_PUBLIC_GTM_ID),
    /** Google Analytics 4, ex.: "G-XXXXXXXXXX".
     *  Se o GA4 já estiver configurado dentro do GTM, deixe vazio para não duplicar. */
    ga4Id: env(process.env.NEXT_PUBLIC_GA4_ID),
    /** Google Ads, ex.: "AW-123456789" */
    googleAdsId: env(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID),
    /** Rótulo da conversão de clique no WhatsApp no Google Ads (opcional), ex.: "AbCdEfGh123" */
    googleAdsWhatsappLabel: env(process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL),
    /** Meta Pixel da mentoria (novo pixel — preencher quando estiver criado) */
    metaPixelId: env(process.env.NEXT_PUBLIC_MENTORIA_META_PIXEL_ID),
    /** TikTok Pixel */
    tiktokPixelId: env(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID),
  },

  /* ---------------------------------------------------------- */
  /*  CONSENTIMENTO (LGPD)                                        */
  /* ---------------------------------------------------------- */
  consent: {
    /**
     * "banner": usa o aviso de consentimento embutido na página.
     * "external": você instalou uma ferramenta de CMP (ex.: via GTM) que
     *   chama window.mntConsent.update({ analytics: true, ads: true }).
     * "none": considera consentimento concedido (não recomendado).
     */
    mode: "banner" as "banner" | "external" | "none",
  },
} as const;

export function whatsappUrl() {
  const n = siteConfig.whatsapp.number.replace(/[^\dA-Z]/gi, "");
  return `https://wa.me/${n}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`;
}
