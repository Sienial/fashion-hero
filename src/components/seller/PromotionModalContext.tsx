'use client'
import { createContext, useContext, useState } from 'react'

type PromotionModalContextValue = {
  isOpen: boolean
  openModal: () => void
  closeModal: () => void
}

const PromotionModalContext = createContext<PromotionModalContextValue | null>(null)

export function PromotionModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <PromotionModalContext.Provider
      value={{ isOpen, openModal: () => setIsOpen(true), closeModal: () => setIsOpen(false) }}
    >
      {children}
    </PromotionModalContext.Provider>
  )
}

export function usePromotionModal() {
  const ctx = useContext(PromotionModalContext)
  if (!ctx) throw new Error('usePromotionModal must be used within PromotionModalProvider')
  return ctx
}
