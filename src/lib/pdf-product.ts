export const PDF_PRODUCT = {
  key: "pdf-guia-shaco",
  name: "PDF Guia Shaco AD",
  priceCentavos: 3990,
} as const

export function isPdfSaleOpen(): boolean {
  return process.env.PDF_SALES_ENABLED === "true"
}

export function getPdfDelivery(): { url: string; password: string | null } | null {
  const url = process.env.PDF_DOWNLOAD_URL
  if (!url) return null
  return { url, password: process.env.PDF_DOWNLOAD_PASSWORD || null }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 && EMAIL_RE.test(value)
}
