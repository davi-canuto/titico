## Why

O projeto Supabase usado pelo app não existe mais (`tenant/user ... not found`), o que quebra o build na Vercel no passo `prisma migrate deploy`. O dono decidiu não manter banco de dados: o site em `www.titiltei.com.br` passa a ser só uma landing estática, sem custo de infraestrutura nem dependência de serviços externos.

## What Changes

- **BREAKING** Remove toda a plataforma: lobby, admin, login/cadastro, checkout, planos, preview de conteúdo e todas as rotas `/api/*`.
- **BREAKING** Remove Prisma/Supabase, NextAuth, Stripe, Woovi/OpenPix, Cal.com, Resend, Upstash e React Query, junto com as dependências, o `proxy.ts` e a pasta `prisma/`.
- A página inicial fica estática, com Header (sem botão de login/lobby), Hero, Produtos, Vídeo, Matchups, Sobre e Footer.
- Os botões "Coaching 1:1" e "Análise de Partida" abrem o WhatsApp do Titiltei.
- O botão "PDF Guia do Shaco" baixa o arquivo direto, de graça, a partir de `/guia-shaco.pdf` em `public/`.
- As seções de planos (`PricingSection`) e de amostras de conteúdo (`ContentSamplesSection`) saem da página.
- Os CTAs que apontavam para `#pricing` passam a apontar para a seção de produtos.
- O script de build passa a ser só `next build`.

## Capabilities

### New Capabilities
- `static-landing`: a landing pública estática, com produtos via WhatsApp, download direto do PDF e matchups a partir de dados estáticos.

### Modified Capabilities
- `admin-content-management`, `admin-trail-item-management`, `admin-trail-management`, `auth`, `checkout`, `content`, `content-player`, `dashboard`, `email-service`, `explorar`, `login-page`, `matchups`, `plans-page`, `products`, `skin-picker`, `stripe-webhook`, `user-profile`, `user-profile-page`, `videos`: todos os requisitos são removidos (a plataforma deixa de existir).

## Impact

- Código: remove `src/app/{(auth),(protected),admin,api,checkout,lobby,planos,preview,register}`, `src/components/{admin,platform,providers}`, quase todo o `src/lib` (fica `matchup-types.ts`), `src/services`, `src/proxy.ts`, `prisma/` e `prisma.config.ts`.
- Dependências: remove `@auth/prisma-adapter`, `@calcom/embed-react`, `@prisma/*`, `prisma`, `pg`, `@supabase/supabase-js`, `@tanstack/*`, `@upstash/*`, `bcryptjs`, `next-auth`, `resend`, `stripe`, `zod`, `react-markdown`, `rehype-sanitize`, `playwright` e os `@types` correspondentes.
- Vercel: nenhuma variável de ambiente passa a ser necessária. Os webhooks do Stripe, Woovi e Cal.com devem ser desativados nos painéis desses serviços.
- Dados: usuários, compras e conteúdos guardados no banco antigo deixam de ser acessíveis.
