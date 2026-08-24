'use client'
import { currentSeller } from '@/data/seller'
import { useSellerAuth } from './SellerAuthContext'

export default function SellerAuthGate({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, loading, login } = useSellerAuth()

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-24" />
  }

  if (!isLoggedIn) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="max-w-md mx-auto text-center">
          <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zM12 14v3m-6 4a8 8 0 1112 0" />
              <rect x="7" y="10" width="10" height="8" rx="1.5" strokeWidth={1.5} />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10V7a3 3 0 016 0v3" />
            </svg>
          </div>
          <h1 className="text-2xl font-black tracking-tight mb-2">Panel Sprzedawcy</h1>
          <p className="text-sm text-gray-500 leading-relaxed mb-8">
            Jesteś obecnie zalogowany jako kupujący. Aby zarządzać ofertami i subskrypcją sklepu, zaloguj się na konto sprzedawcy.
          </p>
          <button
            onClick={login}
            className="w-full bg-black text-white font-bold text-sm tracking-widest py-4 hover:bg-gray-800 transition-colors mb-4"
          >
            ZALOGUJ SIĘ JAKO SPRZEDAWCA
          </button>
          <p className="text-xs text-gray-400">
            Zalogujesz się jako <span className="font-semibold text-gray-600">{currentSeller.name}</span> — to podgląd, logowanie nie wymaga hasła.
          </p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
