import Link from 'next/link'
import SellerSidebar from '@/components/seller/SellerSidebar'
import SellerAuthGate from '@/components/seller/SellerAuthGate'
import { SellerAuthProvider } from '@/components/seller/SellerAuthContext'
import { SellerProductsProvider } from '@/components/seller/SellerProductsContext'
import { PromotionModalProvider } from '@/components/seller/PromotionModalContext'
import PromoteProductModal from '@/components/seller/PromoteProductModal'
import { currentSeller } from '@/data/seller'

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <SellerAuthProvider>
      <SellerAuthGate>
        <SellerProductsProvider>
          <PromotionModalProvider>
            <div className="max-w-7xl mx-auto px-4 py-8">
              {/* Breadcrumb */}
              <nav className="text-xs text-gray-400 mb-6 flex items-center gap-2">
                <Link href="/" className="hover:text-black transition-colors">Home</Link>
                <span>/</span>
                <span className="text-black">Panel Sprzedawcy</span>
              </nav>

              <div className="flex flex-col md:flex-row gap-8">
                <SellerSidebar seller={currentSeller} />
                <div className="flex-1 min-w-0">{children}</div>
              </div>
            </div>

            {/* Rendered once so any "Promuj produkty" CTA on any /seller/* page opens the same modal */}
            <PromoteProductModal />
          </PromotionModalProvider>
        </SellerProductsProvider>
      </SellerAuthGate>
    </SellerAuthProvider>
  )
}
