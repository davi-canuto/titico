## 1. Remover a plataforma

- [x] 1.1 Apagar `src/app/{(auth),(protected),admin,api,checkout,lobby,planos,preview,register}`
- [x] 1.2 Apagar `src/components/{admin,platform,providers}`, `src/services`, `src/proxy.ts` e `src/types` (se só tiver tipos da plataforma)
- [x] 1.3 Apagar de `src/lib` tudo, exceto `matchup-types.ts`
- [x] 1.4 Apagar `prisma/` e `prisma.config.ts`
- [x] 1.5 Apagar `PricingSection`, `ContentSamplesSection`, `PdfPaymentModal` e `BookingPaymentModal`

## 2. Landing estática

- [x] 2.1 Criar `src/lib/links.ts` com `WHATSAPP_URL` e `PDF_URL`
- [x] 2.2 Reescrever `src/app/page.tsx` sem auth/prisma, sem PricingSection e sem ContentSamplesSection
- [x] 2.3 Transformar `ProductsCTA` em Server Component com links (WhatsApp x2 e download do PDF) e `id="pricing"`
- [x] 2.4 Remover a prop `isAuthenticated` e os botões de login/lobby do `LandingHeader`
- [x] 2.5 Remover `QueryProvider` e `next/font/google` do `layout.tsx`
- [x] 2.6 Adicionar em `next.config.ts` os redirects das rotas antigas para `/`

## 3. Dependências e build

- [x] 3.1 Remover as dependências não usadas do `package.json` e trocar o build para `next build`
- [x] 3.2 Rodar `npm install`, `npm run lint` e `npm run build` sem variáveis de ambiente e confirmar que `/` sai estática

## 4. Compra do PDF sem banco

- [x] 4.1 Reinstalar `stripe` e `resend`; criar `src/lib/{pdf-product,stripe,woovi,email}.ts`
- [x] 4.2 Criar `POST /api/checkout/session` e `POST /api/stripe/webhook` (com envio de e-mail)
- [x] 4.3 Criar `POST /api/checkout/pix`, `GET /api/checkout/pix/status` e `POST /api/woovi/webhook` (com envio de e-mail)
- [x] 4.4 Criar as páginas `/checkout/sucesso` (verificação no Stripe) e `/checkout/cancelado`
- [x] 4.5 Restaurar o `PdfPaymentModal` sem login nem "já comprado" e ligá-lo ao botão "Comprar" via Client Component
- [x] 4.6 Remover `/checkout` dos redirects e `PDF_URL` de `links.ts`; o CTA do MatchupGrid volta a apontar para `#pricing`
- [x] 4.7 Lint e build
