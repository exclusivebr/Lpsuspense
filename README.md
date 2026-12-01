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

## Métricas dos anúncios (gasto × leads × vendas)

Em **`/admin/metricas`** o painel cruza o gasto de **todas as suas contas de anúncio** (de perfis do Facebook diferentes)
com os leads desta página e as vendas da sua plataforma de checkout: gasto, CPL, vendas, CPA, faturamento, ROAS e lucro,
com filtro por período, por conta e por campanha / conjunto / anúncio.
A configuração fica em **`/admin/metricas/config`**.

### 1. Parâmetros de URL nos anúncios

Em cada anúncio (Gerenciador do Meta → Rastreamento → **Parâmetros de URL**), cole:

```
utm_source=FB&utm_campaign={{campaign.name}}|{{campaign.id}}&utm_medium={{adset.name}}|{{adset.id}}&utm_content={{ad.name}}|{{ad.id}}&utm_term={{placement}}
```

O nome e o ID de campanha, conjunto e anúncio chegam juntos. A página guarda as UTMs por 30 dias e repassa para os
links de checkout (Hotmart, Kiwify, Eduzz, Monetizze, Ticto, Perfect Pay, Greenn…; outro domínio: `data-checkout` no link).

### 2. Conectar os perfis do Facebook (para puxar o gasto)

1. Em [developers.facebook.com](https://developers.facebook.com) → **Meus apps → Criar app** (tipo Empresa/Business).
   Em **Configurações do app → Básico** copie o **ID do app** e a **Chave secreta**.
2. Na Vercel, crie `META_APP_ID` e `META_APP_SECRET` e faça Redeploy.
3. Em **Funções do app → Funções**, adicione cada perfil do Facebook que tem contas de anúncio como **Administrador ou Testador**
   (enquanto o app estiver em modo de desenvolvimento, só esses perfis conseguem conectar).
4. Para cada perfil, logado nele: abra o [Explorador da Graph API](https://developers.facebook.com/tools/explorer),
   escolha o seu app, em **Permissões** marque `ads_read`, clique em **Generate Access Token**, copie o token e cole em
   `/admin/metricas/config` → **Conectar com token**. O painel troca sozinho por um token de ~60 dias e avisa quando
   estiver perto de vencer (é só repetir o passo).
   - Alternativa: botão **Entrar com Facebook**. Exige adicionar o produto *Login do Facebook* no app e cadastrar
     `https://SEU-DOMINIO/admin/meta/callback` em *URIs de redirecionamento do OAuth válidos*.
5. Em cada perfil conectado, marque quais contas acompanhar (**Acompanhando / Ignorada**).

### 3. Webhook de vendas

Em `/admin/metricas/config` copie a **URL do webhook** e cadastre na sua plataforma (eventos de compra aprovada,
reembolso e chargeback). Funciona com Hotmart, Kiwify, Eduzz e a maioria das outras — o painel lê o JSON de forma
flexível e mostra os últimos webhooks recebidos para você conferir. Venda sem UTM é ligada ao anúncio pelo
**e-mail do lead** (útil quando o link de checkout é enviado no grupo do WhatsApp).

A chave do webhook é gerada a partir do `ADMIN_PASSWORD`; para uma chave fixa, defina `WEBHOOK_SECRET`.

## Rodar local

```bash
cp .env.example .env.local   # preencha os valores
npm install
npm run dev
```

Sem banco configurado, em desenvolvimento os leads ficam só na memória (o admin avisa).
