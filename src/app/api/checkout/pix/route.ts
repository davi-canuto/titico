import { NextRequest, NextResponse } from "next/server"
import { randomUUID } from "crypto"
import { createCharge, isPixEnabled } from "@/lib/woovi"
import { PDF_PRODUCT, isPdfSaleOpen, isValidEmail } from "@/lib/pdf-product"

export async function POST(req: NextRequest) {
  if (!isPdfSaleOpen()) {
    return NextResponse.json({ error: "SALES_PAUSED" }, { status: 503 })
  }

  if (!isPixEnabled()) {
    return NextResponse.json({ error: "PIX_DISABLED" }, { status: 503 })
  }

  let email: unknown
  try {
    email = ((await req.json()) as { email?: unknown })?.email
  } catch {
    return NextResponse.json({ error: "VALIDATION_ERROR" }, { status: 400 })
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "EMAIL_REQUIRED" }, { status: 400 })
  }

  try {
    const charge = await createCharge({
      correlationID: randomUUID(),
      value: PDF_PRODUCT.priceCentavos,
      comment: PDF_PRODUCT.name,
      additionalInfo: [
        { key: "email", value: email },
        { key: "product", value: PDF_PRODUCT.key },
      ],
    })
    return NextResponse.json(charge, { status: 201 })
  } catch (err) {
    console.error("[checkout/pix] Woovi error:", err)
    return NextResponse.json({ error: "WOOVI_ERROR" }, { status: 500 })
  }
}
