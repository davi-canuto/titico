## Context

A landing vende o PDF por cartão (Stripe Checkout) e PIX (Woovi), sem banco (`static-landing-no-database`). O preço vem de `PDF_PRODUCT.priceCentavos`. A entrega acontece pelos webhooks e pelo polling de status do PIX.

## Goals / Non-Goals

**Goals:**
- Pausar novas compras sem remover código, reabrindo apenas via env.
- Bloquear no servidor (cartão e PIX), não só na UI.
- Atualizar o preço para R$ 39,90.

**Non-Goals:**
- Lista de espera / captura de email durante a pausa.
- Alterar webhooks, status do PIX ou a entrega.

## Decisions

- **`isPdfSaleOpen()` só nas rotas que criam cobrança**: webhooks e status do PIX ficam de fora para não deixar pagamentos já iniciados sem entrega.
- **Opt-in (`PDF_SALES_ENABLED === "true"`)**: fail-safe — se a env faltar, a venda fica pausada.
- **Preço via constante única**: só `PDF_PRODUCT.priceCentavos` muda; Stripe, Woovi e split derivam dela.

## Risks / Trade-offs

- [Esquecer de setar a env ao reabrir] → O botão mostra "Vendas pausadas", deixando visível.
