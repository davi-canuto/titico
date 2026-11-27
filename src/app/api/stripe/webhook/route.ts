import { NextRequest, NextResponse } from "next/server"
import type Stripe from "stripe"
import { getStripe } from "@/lib/stripe"
import { PDF_PRODUCT } from "@/lib/pdf-product"
import { sendPdfDelivery } from "@/lib/email"

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  if (!webhookSecret) {
    console.error("[stripe/webhook] STRIPE_WEBHOOK_SECRET is not set")
    return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 })
  }

  const sig = req.headers.get("stripe-signature")
  if (!sig) {
    return NextResponse.json({ error: "Missing stripe-signature" }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    const rawBody = Buffer.from(await req.arrayBuffer())
    event = getStripe().webhooks.constructEvent(rawBody, sig, webhookSecret)
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session
    const email = session.customer_details?.email
    if (session.metadata?.product === PDF_PRODUCT.key && session.payment_status === "paid") {
      if (email) {
        await sendPdfDelivery(email)
      } else {
        console.error("[stripe/webhook] PDF purchased but buyer email not found — skipping delivery email")
      }
    }
  }

  return NextResponse.json({ received: true })
}
