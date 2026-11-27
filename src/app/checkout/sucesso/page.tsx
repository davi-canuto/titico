import Link from "next/link"
import { getStripe } from "@/lib/stripe"
import { PDF_PRODUCT } from "@/lib/pdf-product"

export const dynamic = "force-dynamic"

interface Props {
  searchParams: Promise<{ session_id?: string }>
}

async function isPaidPdfSession(sessionId: string): Promise<boolean> {
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId)
    return session.payment_status === "paid" && session.metadata?.product === PDF_PRODUCT.key
  } catch (err) {
    console.error("[checkout/sucesso] Stripe lookup failed:", err)
    return false
  }
}

export default async function CheckoutSucessoPage({ searchParams }: Props) {
  const { session_id } = await searchParams
  const paid = session_id ? await isPaidPdfSession(session_id) : false

  return (
    <main className="min-h-screen bg-[#0d0d0d] flex items-center justify-center px-4">
      <div className="w-full max-w-md flex flex-col items-center gap-8 text-center">
        {paid ? (
          <>
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#4ade80]/20 bg-[#4ade80]/10">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e3001b]">
                Pagamento confirmado
              </p>
              <h1 className="text-4xl font-black uppercase leading-tight tracking-tight text-white">
                PDF a<br />caminho
              </h1>
              <p className="text-sm text-white/50 leading-relaxed">
                Enviamos o link de download para o seu e-mail. Verifique também a caixa de spam.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-[#161616] px-5 py-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <p className="text-sm text-white/70">Verifique sua caixa de entrada</p>
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/30">
              Pagamento não confirmado
            </p>
            <h1 className="text-4xl font-black uppercase leading-tight tracking-tight text-white">
              Algo deu<br />errado
            </h1>
            <p className="text-sm text-white/50 leading-relaxed">
              Não conseguimos confirmar este pagamento. Se você foi cobrado, fale com a gente em{" "}
              <a href="mailto:titiltei.contatos@gmail.com" className="text-white/70 hover:text-white underline">
                titiltei.contatos@gmail.com
              </a>
              .
            </p>
          </div>
        )}

        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg border border-white/25 hover:border-white active:bg-white/10 px-8 py-3 text-sm font-black uppercase tracking-wider text-white transition-colors"
        >
          Voltar ao site
        </Link>
      </div>
    </main>
  )
}
