'use client'

import { useState } from 'react'
import PdfPaymentModal from './PdfPaymentModal'

interface Props {
  pixEnabled: boolean
  salesPaused: boolean
  children: React.ReactNode
}

export default function PdfBuyButton({ pixEnabled, salesPaused, children }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => !salesPaused && setOpen(true)}
        disabled={salesPaused}
        className="disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white active:bg-white/10 text-white font-black uppercase tracking-wider text-sm px-4 py-2.5 rounded-lg transition-colors"
      >
        {salesPaused ? 'Vendas pausadas' : children}
      </button>
      {open && <PdfPaymentModal open onClose={() => setOpen(false)} pixEnabled={pixEnabled} />}
    </>
  )
}
