## ADDED Requirements

### Requirement: Pagamento com cartão via Stripe Checkout
`POST /api/checkout/session` SHALL criar uma Checkout Session do Stripe para o PDF (preço fixo no servidor, `metadata.product = "pdf-guia-shaco"`) e devolver `checkoutUrl`. O preço e o nome SHALL NOT vir do cliente.

#### Scenario: Visitante paga com cartão
- **WHEN** o visitante escolhe "Cartão de Crédito" no modal
- **THEN** é redirecionado para o Stripe Checkout, e ao concluir volta para `/checkout/sucesso?session_id=...`

#### Scenario: Visitante cancela
- **WHEN** o visitante cancela no Stripe Checkout
- **THEN** volta para `/checkout/cancelado`, que oferece voltar para a home

### Requirement: Página de sucesso verifica no Stripe
`/checkout/sucesso` SHALL buscar a sessão no Stripe e, só quando `payment_status = "paid"` e o produto for o PDF, exibir que o PDF foi enviado por e-mail.

#### Scenario: session_id inválido ou não pago
- **WHEN** `/checkout/sucesso` recebe um `session_id` inexistente ou não pago
- **THEN** a página não confirma o pagamento e oferece contato de suporte

### Requirement: Entrega por e-mail no pagamento com cartão
`POST /api/stripe/webhook` SHALL validar a assinatura `stripe-signature` e, em `checkout.session.completed` pago do PDF, enviar via Resend ao `customer_details.email` o e-mail com `PDF_DOWNLOAD_URL` e `PDF_DOWNLOAD_PASSWORD`.

#### Scenario: Assinatura inválida
- **WHEN** o webhook recebe uma requisição sem assinatura válida
- **THEN** responde `400` e não envia e-mail

#### Scenario: Pagamento concluído
- **WHEN** chega um evento `checkout.session.completed` válido e pago do PDF
- **THEN** o comprador recebe o e-mail com o link e a senha do PDF

### Requirement: Pagamento via PIX (Woovi)
`POST /api/checkout/pix` SHALL exigir um e-mail válido, criar uma cobrança na Woovi com `correlationID` aleatório (`crypto.randomUUID()`), valor fixo no servidor e o e-mail em `additionalInfo`, e devolver QR code e copia-e-cola. Quando `WOOVI_SPLIT_PIX_KEY` estiver definida, SHALL aplicar o split de 80% para essa chave.

#### Scenario: E-mail ausente ou inválido
- **WHEN** o PIX é solicitado sem um e-mail válido
- **THEN** a resposta é `400 EMAIL_REQUIRED`

#### Scenario: PIX pago
- **WHEN** o visitante paga o QR code
- **THEN** o modal, que consulta `GET /api/checkout/pix/status?correlationID=...` a cada 3s, mostra o link e a senha do PDF

#### Scenario: PIX expirado
- **WHEN** a cobrança expira ou passam 10 minutos sem pagamento
- **THEN** o modal oferece gerar um novo QR code

### Requirement: Status do PIX consultado na Woovi
`GET /api/checkout/pix/status` SHALL consultar a cobrança na Woovi e só devolver o link e a senha quando o status for `COMPLETED`.

#### Scenario: Cobrança ainda ativa
- **WHEN** o status da cobrança é `ACTIVE`
- **THEN** a resposta contém apenas `status`, sem link nem senha

### Requirement: Entrega por e-mail no PIX
`POST /api/woovi/webhook` SHALL validar a assinatura HMAC-SHA256 (`x-woovi-signature`) e, para cobrança `COMPLETED` com e-mail em `additionalInfo`, enviar o e-mail com o link e a senha do PDF.

#### Scenario: Assinatura inválida
- **WHEN** o webhook recebe uma assinatura inválida
- **THEN** responde `401` e não envia e-mail
