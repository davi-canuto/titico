import { NextRequest, NextResponse } from "next/server"
import { createHmac, timingSafeEqual } from "crypto"
import { PDF_PRODUCT, isValidEmail } from "@/lib/pdf-product"
import { sendPdfDelivery } from "@/lib/email"

function verifySignature(raw: string, signature: string): boolean {
  const appId = process.env.WOOVI_APP_ID
  if (!appId) return false
  const expected = createHmac("sha256", appId).update(raw).digest("hex")
  if (signature.length !== expected.length) return false
  return timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
}

interface WooviWebhookBody {
  charge?: {
    status?: string
    additionalInfo?: { key?: string; value?: string }[]
  }
}

export async function POST(req: NextRequest) {
  const raw = await req.text()
  const signature = req.headers.get("x-woovi-signature") ?? ""

  if (!verifySignature(raw, signature)) {
    return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 })
  }

  let body: WooviWebhookBody
  try {
    body = JSON.parse(raw) as WooviWebhookBody
  } catch {
    return NextResponse.json({ ok: true })
  }

  const charge = body.charge
  if (charge?.status !== "COMPLETED") {
    return NextResponse.json({ ok: true })
  }

  const info = Object.fromEntries((charge.additionalInfo ?? []).map((i) => [i.key, i.value]))
  if (info.product === PDF_PRODUCT.key && isValidEmail(info.email)) {
    await sendPdfDelivery(info.email)
  }

  return NextResponse.json({ ok: true })
}
