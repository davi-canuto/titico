## ADDED Requirements

### Requirement: Preço do PDF
O PDF SHALL custar R$ 39,90 (`3990` centavos), valor fixo no servidor e usado tanto na Checkout Session do Stripe quanto na cobrança PIX da Woovi.

#### Scenario: Cobrança com o preço atual
- **WHEN** uma Checkout Session ou cobrança PIX do PDF é criada
- **THEN** o valor cobrado é `3990` centavos

### Requirement: Pausa de vendas do PDF
As vendas do PDF SHALL estar abertas somente quando a variável de ambiente `PDF_SALES_ENABLED` for exatamente `"true"`. Com vendas pausadas, o servidor MUST NOT criar cobranças, e a entrega de pagamentos já iniciados (webhooks e status do PIX) SHALL continuar funcionando.

#### Scenario: Vendas pausadas na landing
- **WHEN** `PDF_SALES_ENABLED` está ausente ou diferente de `"true"`
- **THEN** o botão do PDF fica desabilitado com o texto "Vendas pausadas" e o modal de pagamento não abre

#### Scenario: Checkout bloqueado no servidor
- **WHEN** `POST /api/checkout/session` ou `POST /api/checkout/pix` é chamado com vendas pausadas
- **THEN** a resposta é `503` com `{ "error": "SALES_PAUSED" }` e nenhuma cobrança é criada

#### Scenario: Entrega durante a pausa
- **WHEN** um pagamento iniciado antes da pausa é confirmado
- **THEN** o PDF é entregue normalmente
