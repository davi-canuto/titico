## Context

O app é um Next.js 16 com Prisma (Supabase Postgres), NextAuth, Stripe, Woovi, Cal.com, Resend e Upstash. O banco foi perdido e o dono não quer mais manter infraestrutura. A landing (`src/app/page.tsx`) já é quase toda estática: só lê do banco os produtos, as amostras de conteúdo e a configuração do PIX, além da sessão do usuário.

## Goals / Non-Goals

**Goals:**
- Build sem banco de dados. A landing funciona sem variáveis de ambiente, e só a compra do PDF depende de Stripe, Woovi e Resend.
- A página inicial deve ser pré-renderizada como estática.
- Remover o código morto em vez de deixá-lo atrás de flags.

**Non-Goals:**
- Área de membros, login e venda de coaching ou análise online.
- Migrar ou exportar os dados do banco antigo.

## Decisions

- **Apagar em vez de desativar.** O código da plataforma continua no histórico do git, e manter os arquivos exigiria manter as dependências e as variáveis de ambiente. Alternativa descartada: usar feature flags, que só manteriam o build frágil.
- **Links como constantes no código.** O link do WhatsApp e o caminho do PDF ficam em `src/lib/links.ts`. Alternativa descartada: variáveis de ambiente, que trariam de volta a configuração na Vercel por causa de valores públicos e fixos.
- **Compra do PDF sem banco.** A fonte da verdade é o provedor de pagamento: a página de sucesso consulta a Checkout Session no Stripe, o status do PIX é consultado na Woovi (`GET /charge/{id}`) e os webhooks assinados disparam o e-mail. Como não existe tabela de compras, a idempotência fica por conta do provedor: no pior caso, o comprador recebe um e-mail duplicado quando há retry. O e-mail do comprador de PIX vai em `additionalInfo` da cobrança e volta no webhook. O `correlationID` usa `crypto.randomUUID()`, para não dar para adivinhar e assim proteger o link de download devolvido pelo endpoint de status. O PDF continua privado, entregue por link e senha que ficam em variáveis de ambiente, e não vai para o `public/`.
- **Produto como constante.** Nome e preço (R$ 29,90) ficam em `src/lib/pdf-product.ts`. O split PIX 80/20 só é aplicado quando `WOOVI_SPLIT_PIX_KEY` está definida, e o split do Stripe Connect continua opcional pelas variáveis existentes.
- **`ProductsCTA` vira Server Component.** Coaching e análise viram links de WhatsApp, e `BookingPaymentModal` sai. O botão do PDF fica em um pequeno Client Component, que abre o `PdfPaymentModal` (sem login: o e-mail é sempre pedido no PIX).
- **`LandingHeader` continua Client Component** por causa do menu mobile, mas perde a prop `isAuthenticated` e o botão de login/lobby.
- **Âncora `#pricing` passa a ficar na seção de produtos**, para que os CTAs existentes do Hero, do MatchupGrid e do Header continuem funcionando sem mudar de texto.
- **Remover `next/font/google`.** O AGENTS.md proíbe fontes externas, e o build fica sem acesso à rede. O site passa a usar Arial/Helvetica.

## Risks / Trade-offs

- [Links antigos (`/lobby`, `/login`, `/planos`) passam a dar 404] → Aceito. Opcionalmente, dá para redirecionar esses caminhos para `/` no `next.config.ts`, e esta mudança inclui esse redirecionamento.
- [Sem rate limit (Upstash removido), os endpoints de criação de cobrança podem ser chamados em excesso] → Só criam sessões e cobranças pendentes, sem custo nem efeito colateral. Pode ser revisto depois.
- [Sem as variáveis `PDF_DOWNLOAD_URL`/`PDF_DOWNLOAD_PASSWORD`, o pagamento é confirmado mas a entrega falha] → A tela mostra o contato de suporte, e o erro fica nos logs da Vercel.
- [O webhook do Cal.com continua disparando contra uma rota que deixa de existir] → Desativá-lo no painel. Os webhooks do Stripe e da Woovi continuam em uso.
