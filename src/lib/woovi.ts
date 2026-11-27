const WOOVI_BASE = process.env.WOOVI_BASE_URL ?? "https://api.openpix.com.br/api/v1"

export type WooviChargeStatus = "ACTIVE" | "COMPLETED" | "EXPIRED"

export interface WooviCharge {
  correlationID: string
  qrCodeImage: string
  brCode: string
}

export interface WooviAdditionalInfo {
  key: string
  value: string
}

function appId(): string {
  const id = process.env.WOOVI_APP_ID
  if (!id) throw new Error("WOOVI_APP_ID is not set")
  return id
}

export function isPixEnabled(): boolean {
  return Boolean(process.env.WOOVI_APP_ID)
}

export async function createCharge(params: {
  correlationID: string
  value: number
  comment: string
  additionalInfo: WooviAdditionalInfo[]
}): Promise<WooviCharge> {
  const body: Record<string, unknown> = {
    correlationID: params.correlationID,
    value: params.value,
    comment: params.comment,
    additionalInfo: params.additionalInfo,
  }
  const splitKey = process.env.WOOVI_SPLIT_PIX_KEY
  if (splitKey) {
    body.splits = [{ pixAlias: { key: splitKey }, value: Math.floor(params.value * 0.8) }]
  }
  const res = await fetch(`${WOOVI_BASE}/charge`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: appId() },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Woovi createCharge failed ${res.status}: ${text}`)
  }
  const data = (await res.json()) as { charge: WooviCharge }
  return {
    correlationID: data.charge.correlationID,
    qrCodeImage: data.charge.qrCodeImage,
    brCode: data.charge.brCode,
  }
}

export async function getCharge(correlationID: string): Promise<{ status: WooviChargeStatus }> {
  const res = await fetch(`${WOOVI_BASE}/charge/${encodeURIComponent(correlationID)}`, {
    headers: { Authorization: appId() },
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`Woovi getCharge failed ${res.status}`)
  }
  const data = (await res.json()) as { charge: { status: WooviChargeStatus } }
  return { status: data.charge.status }
}
