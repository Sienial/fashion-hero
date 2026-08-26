'use client'
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { usePostHog } from 'posthog-js/react'
import { Sparkline, MonthlyBarChart } from '@/components/seller/TrendCharts'
import TrendsPaywallModal from '@/components/seller/TrendsPaywallModal'
import { useMarketTrendsAccess } from '@/components/seller/useMarketTrendsAccess'
import {
  trendCategories,
  top10ByCategory,
  getLookalikeResult,
  formatPLN,
  formatPctChange,
  DEMO_LOOKALIKE_QUERY,
} from '@/data/marketTrends'

type Tab = 'top10' | 'lookalike'

function LockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="5" y="11" width="14" height="9" rx="1.5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 11V7a4 4 0 018 0v4" />
    </svg>
  )
}

export default function TrendsPage() {
  const posthog = usePostHog()
  const { loading: flagLoading, hasAccess } = useMarketTrendsAccess()
  const [activeTab, setActiveTab] = useState<Tab>('top10')
  const [category] = useState(trendCategories[0].slug)
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [paywallOpen, setPaywallOpen] = useState(false)

  const products = top10ByCategory[category] ?? []
  const lookalike = useMemo(() => getLookalikeResult(submittedQuery), [submittedQuery])
  const categoryLabel = trendCategories.find((c) => c.slug === category)?.label ?? category

  const openPaywall = () => {
    posthog?.capture('trends_paywall_click', {
      source: activeTab === 'top10' ? 'category_view' : 'lookalike_view',
    })
    setPaywallOpen(true)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmittedQuery(query)
  }

  // Blank while the market-trends flag is still loading, to avoid flashing
  // the blocked screen for test-group sellers.
  if (flagLoading) {
    return <div className="py-24" />
  }

  if (!hasAccess) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
          <LockIcon className="w-6 h-6 text-gray-500" />
        </div>
        <h1 className="text-2xl font-black tracking-tight mb-2">Trendy rynkowe</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Ta funkcja nie jest jeszcze dostępna na Twoim koncie.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-2xl font-black tracking-tight">Trendy rynkowe</h1>
          <span className="text-[10px] font-bold tracking-wide uppercase bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
            Wersja demo
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">Ceny konkurencji — fragment danych, pełny dostęp wymaga subskrypcji</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200 mb-6">
        <button
          type="button"
          onClick={() => setActiveTab('top10')}
          className={`pb-3 text-sm font-bold tracking-wide border-b-2 -mb-px transition-colors ${
            activeTab === 'top10' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          Top 10 w kategorii
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('lookalike')}
          className={`pb-3 text-sm font-bold tracking-wide border-b-2 -mb-px transition-colors ${
            activeTab === 'lookalike' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          Znajdź podobny produkt
        </button>
      </div>

      {/* Top 10 w kategorii */}
      {activeTab === 'top10' && (
        <section>
          <div className="flex items-center gap-3 flex-wrap mb-4">
            <div className="relative">
              <select
                disabled
                value={category}
                aria-label="Kategoria (zablokowana w wersji demo)"
                className="appearance-none border border-gray-200 text-sm pl-3 pr-8 py-2 rounded bg-gray-50 text-gray-400 cursor-not-allowed"
              >
                {trendCategories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </select>
              <LockIcon className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            <p className="text-xs text-gray-400">
              W wersji demo widoczna jest tylko kategoria „{categoryLabel}”. Pozostałe kategorie odblokujesz z pełnym dostępem.
            </p>
          </div>

          <div className="border border-gray-200 rounded overflow-hidden overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="bg-gray-50 text-left text-xs font-bold tracking-wider text-gray-500 uppercase">
                  <th className="px-4 py-3">Produkt</th>
                  <th className="px-4 py-3">Cena</th>
                  <th className="px-4 py-3">Zmiana m/m</th>
                  <th className="px-4 py-3">12 mies.</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded overflow-hidden bg-gray-100 shrink-0">
                          <Image src={p.image} alt={p.name} fill className="object-cover" sizes="48px" />
                        </div>
                        <p className="font-medium">{p.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold whitespace-nowrap">{formatPLN(p.price)}</td>
                    <td className={`px-4 py-3 font-semibold whitespace-nowrap ${p.changePct >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatPctChange(p.changePct)}
                    </td>
                    <td className="px-4 py-3">
                      <Sparkline data={p.history} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Look-alike */}
      {activeTab === 'lookalike' && (
        <section>
          <form onSubmit={handleSearch} className="flex gap-3 mb-2 flex-wrap">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="np. sneakersy skórzane białe damskie 38"
              className="flex-1 min-w-[240px] border border-gray-300 text-sm px-3 py-2 rounded bg-white focus:outline-none focus:border-black"
            />
            <button
              type="submit"
              disabled={!query.trim()}
              className="bg-black text-white font-bold text-sm tracking-widest px-6 py-2 hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              SZUKAJ
            </button>
          </form>
          <p className="text-xs text-gray-400 mb-6">
            W wersji demo wyszukiwarka zwraca pełne dane tylko dla jednego produktu —{' '}
            <button
              type="button"
              onClick={() => {
                setQuery(DEMO_LOOKALIKE_QUERY)
                setSubmittedQuery(DEMO_LOOKALIKE_QUERY)
              }}
              className="underline font-medium text-gray-600 hover:text-black"
            >
              wypróbuj: „{DEMO_LOOKALIKE_QUERY}”
            </button>
            . Inne zapytania pokażą podgląd zablokowany za paywallem.
          </p>

          {lookalike && (
            <div className="relative border border-gray-200 rounded p-6 overflow-hidden">
              <div className={lookalike.locked ? 'blur-sm select-none pointer-events-none' : ''} aria-hidden={lookalike.locked}>
                <p className="text-xs text-gray-400 mb-4">Wyniki dla: „{lookalike.query}”</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-1">Mediana 12 mies.</p>
                    <p className="text-lg font-black">{formatPLN(lookalike.median)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-1">Twoja cena</p>
                    <p className="text-lg font-black">
                      {formatPLN(lookalike.userPrice)}{' '}
                      <span className={lookalike.deviationPct >= 0 ? 'text-green-600' : 'text-red-600'}>
                        ({formatPctChange(lookalike.deviationPct, 1)})
                      </span>
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-1">Zakres</p>
                    <p className="text-lg font-black">
                      {formatPLN(lookalike.min)} – {formatPLN(lookalike.max)}
                    </p>
                  </div>
                </div>
                <MonthlyBarChart data={lookalike.monthly} userPrice={lookalike.userPrice} />
              </div>

              {lookalike.locked && (
                <div className="absolute inset-0 bg-white/70 flex flex-col items-center justify-center gap-2 text-center p-6">
                  <LockIcon className="w-6 h-6 text-gray-500" />
                  <p className="text-sm font-bold">Pełne wyniki tylko w płatnym dostępie</p>
                  <p className="text-xs text-gray-500 max-w-xs">
                    Wersja demo pokazuje działającą wyszukiwarkę tylko dla jednego przykładowego produktu.
                  </p>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Single paywall CTA — bottom of screen, applies to whichever tab is active */}
      <div className="mt-10 pt-6 border-t border-gray-200 flex items-center justify-between flex-wrap gap-4">
        <p className="text-sm text-gray-500 max-w-md">
          To ograniczony podgląd funkcji. Pełny dostęp odblokowuje wszystkie kategorie i nielimitowane wyszukiwania look-alike.
        </p>
        <button
          type="button"
          onClick={openPaywall}
          className="bg-black text-white font-bold text-sm tracking-widest px-6 py-3 hover:bg-gray-800 transition-colors shrink-0"
        >
          WYKUP DOSTĘP — 199 ZŁ/MIES
        </button>
      </div>

      <TrendsPaywallModal isOpen={paywallOpen} onClose={() => setPaywallOpen(false)} />
    </div>
  )
}
