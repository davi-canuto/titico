## Why

O fluxo de compra do PDF ainda não está estável, então as vendas precisam ser pausadas até a estabilização. Ao reabrir, o PDF passa a custar R$ 39,90.

## What Changes

- Nova flag de ambiente `PDF_SALES_ENABLED`: vendas ficam pausadas a menos que o valor seja exatamente `"true"` (padrão seguro: pausado).
- Com vendas pausadas, `POST /api/checkout/session` e `POST /api/checkout/pix` respondem `503` com `SALES_PAUSED` sem criar cobrança na Stripe ou na Woovi.
- Com vendas pausadas, o botão do PDF na landing fica desabilitado com o texto "Vendas pausadas".
- Webhooks (Stripe e Woovi), `/checkout/sucesso` e `GET /api/checkout/pix/status` continuam funcionando para entregar pagamentos já iniciados.
- Preço do PDF muda de R$ 29,90 (`2990`) para R$ 39,90 (`3990`), no cartão e no PIX.

## Capabilities

### New Capabilities
<!-- nenhuma -->

### Modified Capabilities
- `pdf-checkout`: preço fixo de R$ 39,90 e venda pausável por flag de ambiente.

## Impact

- `src/lib/pdf-product.ts`, `src/app/api/checkout/session/route.ts`, `src/app/api/checkout/pix/route.ts`, `src/components/landing/ProductsCTA.tsx`, `src/components/landing/PdfBuyButton.tsx`.
- Nova env var `PDF_SALES_ENABLED` na Vercel (`false` enquanto pausado).
- Depende do change `static-landing-no-database` (que introduz o spec `pdf-checkout`) ser arquivado antes deste.
