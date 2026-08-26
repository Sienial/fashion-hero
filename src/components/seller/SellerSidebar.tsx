'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { SellerProfile } from '@/data/seller'
import { useSellerAuth } from './SellerAuthContext'
import { useMarketTrendsAccess } from './useMarketTrendsAccess'

type NavItem = { href: string; label: string; icon: React.ReactNode; badge?: string }

const navItems: NavItem[] = [
  {
    href: '/seller',
    label: 'Dashboard',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
      </svg>
    ),
  },
  {
    href: '/seller/listings',
    label: 'Moje oferty',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    href: '/seller/trendy',
    label: 'Trendy rynkowe',
    badge: 'Nowość',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" />
      </svg>
    ),
  },
  {
    href: '/seller/subscription',
    label: 'Subskrypcja',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6h18M3 6a2 2 0 012-2h14a2 2 0 012 2M3 6v12a2 2 0 002 2h14a2 2 0 002-2V6m-18 4h18" />
      </svg>
    ),
  },
]

export default function SellerSidebar({ seller }: { seller: SellerProfile }) {
  const pathname = usePathname()
  const { logout } = useSellerAuth()
  const { hasAccess: hasMarketTrendsAccess } = useMarketTrendsAccess()

  // Hidden until the market-trends flag resolves to "test" — control-group
  // sellers (and the brief pre-flag-load window) never see this nav item.
  const visibleNavItems = navItems.filter((item) => item.href !== '/seller/trendy' || hasMarketTrendsAccess)

  return (
    <aside className="w-full md:w-64 shrink-0">
      {/* Seller card */}
      <div className="bg-gray-50 rounded p-5 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0">
            {seller.logoInitial}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-sm truncate flex items-center gap-1.5">
              {seller.name}
              {seller.plan === 'pro' && (
                <span className="text-xs bg-black text-white px-1 rounded">Pro</span>
              )}
            </p>
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
              <span className="text-yellow-400">★</span> {seller.rating} ({seller.reviewCount})
            </p>
          </div>
        </div>
        {seller.verified && (
          <p className="text-xs text-green-600 font-medium mt-3 flex items-center gap-1">
            <span>✓</span> Zweryfikowany sprzedawca
          </p>
        )}
      </div>

      {/* Nav */}
      <nav className="space-y-1">
        {visibleNavItems.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium tracking-wide transition-colors ${
                active ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              <span className="flex items-center gap-2">
                {item.label}
                {item.badge && (
                  <span className="text-[10px] font-bold tracking-wide uppercase bg-green-500 text-white px-1.5 py-0.5 rounded">
                    {item.badge}
                  </span>
                )}
              </span>
            </Link>
          )
        })}
      </nav>

      <button
        onClick={logout}
        className="w-full text-left px-3 py-2.5 mt-4 text-xs font-medium tracking-wide text-gray-400 hover:text-black transition-colors"
      >
        ← Wyloguj z panelu sprzedawcy
      </button>
    </aside>
  )
}
