import { Resend } from "resend"
import { getPdfDelivery } from "./pdf-product"
import { pdfDeliveryEmail } from "./pdf-delivery-email"

export async function sendPdfDelivery(to: string): Promise<void> {
  const delivery = getPdfDelivery()
  if (!delivery) {
    console.error("[email] PDF_DOWNLOAD_URL is not set — skipping PDF delivery")
    return
  }
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error("[email] RESEND_API_KEY is not set — skipping PDF delivery")
    return
  }
  const from = process.env.EMAIL_FROM ?? "Titiltei <noreply@titiltei.com.br>"
  const { subject, html } = pdfDeliveryEmail(delivery.url, delivery.password ?? undefined)
  const { error } = await new Resend(apiKey).emails.send({ from, to, subject, html })
  if (error) console.error("[email] Failed to send PDF delivery:", error.message)
}
