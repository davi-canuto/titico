import { NextRequest, NextResponse } from "next/server"
import { getCharge } from "@/lib/woovi"
import { getPdfDelivery } from "@/lib/pdf-product"

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function GET(req: NextRequest) {
  const correlationID = req.nextUrl.searchParams.get("correlationID")
  if (!correlationID || !UUID_RE.test(correlationID)) {
    return NextResponse.json({ error: "MISSING_CORRELATION_ID" }, { status: 400 })
  }

  try {
    const { status } = await getCharge(correlationID)
    if (status !== "COMPLETED") {
      return NextResponse.json({ status })
    }
    const delivery = getPdfDelivery()
    return NextResponse.json(
      { status, downloadUrl: delivery?.url ?? null, downloadPassword: delivery?.password ?? null },
      { headers: { "Cache-Control": "no-store" } },
    )
  } catch (err) {
    console.error("[checkout/pix/status] Woovi error:", err)
    return NextResponse.json({ error: "WOOVI_ERROR" }, { status: 500 })
  }
}
