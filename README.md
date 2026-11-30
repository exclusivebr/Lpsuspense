# Arquivo 00X — Página de lista confidencial

Landing page de suspense para o lançamento da mentoria (o nome não aparece na página).
Coleta **nome, e-mail e WhatsApp**, salva no banco e redireciona o lead para o seu WhatsApp.
Os leads ficam num painel em **`/admin`** (protegido por senha), com busca, contagem e download em CSV.

Feito com Next.js 16 (App Router), pronto para a Vercel.

## Publicar na Vercel

1. Em vercel.com → **Add New → Project** → importe este repositório.
2. **Banco de dados:** no projeto, vá em **Storage → Create → Blob** (acesso **Private**) e conecte ao projeto.
   Isso cria sozinho a variável `BLOB_READ_WRITE_TOKEN`. Cada lead vira um arquivo JSON privado.
   (Alternativa: Upstash for Redis, que cria `KV_REST_API_URL` e `KV_REST_API_TOKEN`.)
3. Em **Settings → Environment Variables**, adicione:

| Variável | Exemplo | Para quê |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_LINK` | `https://chat.whatsapp.com/...` | Grupo do WhatsApp para onde o lead vai (padrão já definido no código) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `5511999999999` | Seu WhatsApp (55 + DDD + número, só dígitos) |
| `ADMIN_PASSWORD` | uma senha forte | Senha do painel `/admin` |
| `NEXT_PUBLIC_WHATSAPP_MESSAGE` | `Oi! Sou {nome} e quero entrar na lista secreta 🔒` | (Opcional) Mensagem pronta. `{nome}` vira o primeiro nome |
| `NEXT_PUBLIC_LAUNCH_DATE` | `2026-11-20T20:00:00-03:00` | (Opcional) Liga a contagem regressiva |

4. Faça **Redeploy** depois de mudar variáveis (as `NEXT_PUBLIC_*` entram no build).

## Usar

- Página: `https://seu-dominio/` — use links com UTM nos stories, ex.: `?utm_source=instagram&utm_campaign=stories-dia3`. A origem aparece no admin.
- Admin: `https://seu-dominio/admin`

## Rodar local

```bash
cp .env.example .env.local   # preencha os valores
npm install
npm run dev
```

Sem banco configurado, em desenvolvimento os leads ficam só na memória (o admin avisa).

---

# Mentoria Marcha no Tráfego em Grupo — página `/mentoria`

Landing page premium de conversão para WhatsApp (React + TypeScript + Tailwind CSS v4 + Lucide).
Fica em **`https://seu-dominio/mentoria`**, com layout e estilos próprios, separada da página de suspense.

> Para que ela vire a página principal (`/`), mova `app/(suspense)/page.tsx` para outra rota e
> renomeie `app/(mentoria)/mentoria` para que a página fique em `app/(mentoria)/page.tsx`
> (ajuste também `path` em `config/mentoria.ts`).

## Onde editar

Tudo fica em **`config/mentoria.ts`**: número do WhatsApp e mensagem, logo, fotos do mentor,
Instagram, indicadores do mentor, resultados, depoimentos, screenshots da comunidade, texto da
próxima turma, IDs de rastreamento e modo de consentimento. Imagens vão em `public/mentoria/`.

- **WhatsApp:** variável `NEXT_PUBLIC_MENTORIA_WHATSAPP_NUMBER` (ou edite o arquivo). Todos os botões usam o mesmo link `https://wa.me/<número>?text=<mensagem>` e abrem em nova aba.
- **Logo / foto do mentor / app:** enquanto estiverem `null`, a página mostra uma marca provisória e espaços reservados elegantes (nenhuma foto é inventada).
- **Resultados e depoimentos:** a seção **fica oculta** (inclusive no menu) até haver pelo menos um item real. As imagens abrem ampliadas ao clicar.
- **Indicadores do mentor** (`mentor.stats`): ocultos enquanto vazios. Use só números comprováveis.
- **Imagem de compartilhamento (WhatsApp):** gerada automaticamente em `app/(mentoria)/mentoria/opengraph-image.tsx`. Para usar uma arte própria, troque esse arquivo por `opengraph-image.jpg` (1200x630).
- **Política de Privacidade e Termos:** `app/(mentoria)/mentoria/privacidade` e `/termos` — texto-base, revise com seu jurídico.

## Rastreamento

Os scripts só carregam quando o ID correspondente está preenchido (GTM, GA4, Google Ads, Meta Pixel, TikTok Pixel).
A mentoria usa um **Meta Pixel próprio**, na variável `NEXT_PUBLIC_MENTORIA_META_PIXEL_ID` — separado do pixel da página de suspense (`NEXT_PUBLIC_META_PIXEL_ID`).
Se o GA4 estiver dentro do GTM, deixe `NEXT_PUBLIC_GA4_ID` vazio para não duplicar.

Eventos enviados ao `window.dataLayer` (com UTMs e click IDs, quando houver):

| Evento | Quando | Parâmetros |
| --- | --- | --- |
| `mentoria_page_view` | carregou a página | `page_title`, `page_path` |
| `whatsapp_click` | clique em qualquer botão de WhatsApp | `click_section` (hero, header, menu_mobile, como_funciona, comunidade, oferta, chamada_final, botao_flutuante, barra_mobile, rodape), `click_label` |
| `instagram_click` | clique no Instagram | `click_section` |
| `scroll_depth` | 25 / 50 / 75 / 90 / 100% | `scroll_percent` |
| `faq_interaction` | abriu/fechou pergunta | `faq_question`, `faq_action` |
| `result_image_open` | ampliou uma imagem de resultado | `result_label` |
| `consent_update` | escolha de cookies | `consent_analytics`, `consent_ads` |

Nos pixels, o clique no WhatsApp vira `Contact` + `whatsapp_click` (Meta) e `Contact` (TikTok).
Nenhum evento de compra ou de lead é disparado. No Google Ads, preencha `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL` para registrar o clique como conversão.

Parâmetros preservados: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `gclid`, `ttclid`
(gravados no navegador somente após o consentimento).

## Consentimento (LGPD)

Google Consent Mode v2 inicia **negado**; Meta e TikTok ficam em espera até o aceite.
`consent.mode` em `config/mentoria.ts`:
- `"banner"` (padrão): aviso de cookies embutido, com "Preferências de cookies" no rodapé;
- `"external"`: sua CMP chama `window.mntConsent.update({ analytics: true, ads: true })`;
- `"none"`: considera consentimento concedido (não recomendado).
