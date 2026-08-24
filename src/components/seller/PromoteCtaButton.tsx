'use client'
import Link from 'next/link'
import { currentSeller } from '@/data/seller'
import { usePromotionModal } from './PromotionModalContext'

type Props = {
  children: React.ReactNode
  className?: string
}

/** Opens the shared "Promuj produkt" modal — used on Dashboard, Listings, and
 *  Subscription so every entry point launches the exact same flow. */
export default function PromoteCtaButton({ children, className }: Props) {
  const { openModal } = usePromotionModal()
  const isPro = currentSeller.plan === 'pro'

  if (!isPro) {
    return (
      <Link href="/seller/subscription" className={className}>
        🔒 DOSTĘPNE W PLANIE PRO
      </Link>
    )
  }

  return (
    <button type="button" onClick={openModal} className={className}>
      {children}
    </button>
  )
}
