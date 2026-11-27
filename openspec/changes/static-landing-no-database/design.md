## Context

O app é um Next.js 16 com Prisma (Supabase Postgres), NextAuth, Stripe, Woovi, Cal.com, Resend e Upstash. O banco foi perdido e o dono não quer mais manter infraestrutura. A landing (`src/app/page.tsx`) já é quase toda estática: só lê do banco os produtos, as amostras de conteúdo e a configuração do PIX, além da sessão do usuário.

## Goals / Non-Goals

**Goals:**
- Build e runtime sem nenhuma variável de ambiente nem serviço externo.
- A página inicial deve ser pré-renderizada como estática.
- Remover o código morto em vez de deixá-lo atrás de flags.

**Non-Goals:**
- Venda online, área de membros ou login.
- Migrar ou exportar os dados do banco antigo.

## Decisions

- **Apagar em vez de desativar.** O código da plataforma continua no histórico do git, e manter os arquivos exigiria manter as dependências e as variáveis de ambiente. Alternativa descartada: usar feature flags, que só manteriam o build frágil.
- **Links como constantes no código.** O link do WhatsApp e o caminho do PDF ficam em `src/lib/links.ts`. Alternativa descartada: variáveis de ambiente, que trariam de volta a configuração na Vercel por causa de valores públicos e fixos.
- **PDF servido de `public/`.** O arquivo `public/guia-shaco.pdf` é entregue pela CDN da Vercel e o botão usa `<a href download>`. O arquivo é público por decisão do dono.
- **`ProductsCTA` vira Server Component.** Sem modais nem estado, os botões passam a ser links. Isso elimina `PdfPaymentModal` e `BookingPaymentModal`.
- **`LandingHeader` continua Client Component** por causa do menu mobile, mas perde a prop `isAuthenticated` e o botão de login/lobby.
- **Âncora `#pricing` passa a ficar na seção de produtos**, para que os CTAs existentes do Hero, do MatchupGrid e do Header continuem funcionando sem mudar de texto.
- **Remover `next/font/google`.** O AGENTS.md proíbe fontes externas, e o build fica sem acesso à rede. O site passa a usar Arial/Helvetica.

## Risks / Trade-offs

- [O PDF pago vira público e qualquer pessoa pode compartilhar o link] → Decisão consciente do dono.
- [Links antigos (`/lobby`, `/login`, `/planos`) passam a dar 404] → Aceito. Opcionalmente, dá para redirecionar esses caminhos para `/` no `next.config.ts`, e esta mudança inclui esse redirecionamento.
- [O arquivo `guia-shaco.pdf` não está no repositório hoje] → O dono precisa adicioná-lo em `public/`. Sem o arquivo, o botão leva a um 404.
- [Webhooks externos continuam disparando contra rotas que deixam de existir] → Desativá-los nos painéis do Stripe, Woovi e Cal.com.
