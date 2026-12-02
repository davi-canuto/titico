import { NextRequest, NextResponse } from "next/server"
import { getStripe, buildPaymentIntentData } from "@/lib/stripe"
import { PDF_PRODUCT, isPdfSaleOpen } from "@/lib/pdf-product"

export async function POST(req: NextRequest) {
  if (!isPdfSaleOpen()) {
    return NextResponse.json({ error: "SALES_PAUSED" }, { status: 503 })
  }

  const appUrl = process.env.APP_URL ?? req.nextUrl.origin

  try {
    const checkoutSession = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "brl",
            unit_amount: PDF_PRODUCT.priceCentavos,
            product_data: { name: PDF_PRODUCT.name },
          },
        },
      ],
      success_url: `${appUrl}/checkout/sucesso?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/checkout/cancelado`,
      metadata: { product: PDF_PRODUCT.key },
      payment_intent_data: buildPaymentIntentData(PDF_PRODUCT.priceCentavos),
    })
    return NextResponse.json({ checkoutUrl: checkoutSession.url })
  } catch (err) {
    console.error("[checkout/session] Stripe error:", err)
    return NextResponse.json({ error: "STRIPE_ERROR" }, { status: 500 })
  }
}
