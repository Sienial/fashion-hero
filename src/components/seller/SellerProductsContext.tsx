'use client'
import { createContext, useContext, useState } from 'react'
import { sellerProducts as initialSellerProducts, type SellerProduct } from '@/data/seller'

type SellerProductsContextValue = {
  products: SellerProduct[]
  setProducts: React.Dispatch<React.SetStateAction<SellerProduct[]>>
}

const SellerProductsContext = createContext<SellerProductsContextValue | null>(null)

export function SellerProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<SellerProduct[]>(initialSellerProducts)

  return (
    <SellerProductsContext.Provider value={{ products, setProducts }}>
      {children}
    </SellerProductsContext.Provider>
  )
}

export function useSellerProducts() {
  const ctx = useContext(SellerProductsContext)
  if (!ctx) throw new Error('useSellerProducts must be used within SellerProductsProvider')
  return ctx
}
