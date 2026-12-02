## 1. Produto

- [x] 1.1 Alterar `PDF_PRODUCT.priceCentavos` para `3990` em `src/lib/pdf-product.ts`
- [x] 1.2 Adicionar `isPdfSaleOpen()` em `src/lib/pdf-product.ts` (true só se `PDF_SALES_ENABLED === "true"`)

## 2. Checkout

- [x] 2.1 Em `POST /api/checkout/session`, responder `503 { error: "SALES_PAUSED" }` quando pausado, antes de chamar a Stripe
- [x] 2.2 Em `POST /api/checkout/pix`, responder `503 { error: "SALES_PAUSED" }` quando pausado, antes de chamar a Woovi

## 3. Landing

- [x] 3.1 Passar `salesPaused` de `ProductsCTA` para `PdfBuyButton`
- [x] 3.2 Em `PdfBuyButton`, desabilitar o botão e mostrar "Vendas pausadas" quando pausado

## 4. Verificação

- [x] 4.1 Rodar `npm run lint` e `npx tsc --noEmit`
- [x] 4.2 Validar o change com `openspec validate pause-pdf-sales-and-reprice`
