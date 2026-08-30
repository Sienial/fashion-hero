'use client'
import { useState } from 'react'
import PromoteCtaButton from '@/components/seller/PromoteCtaButton'
import PromotedListingsGate from '@/components/seller/PromotedListingsGate'
import { billingHistory, currentSeller, planDetails, planFeatures, type SellerPlan } from '@/data/seller'

function FeatureValue({ value }: { value: boolean | string }) {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="text-green-600 font-bold">✓</span>
    ) : (
      <span className="text-gray-300">—</span>
    )
  }
  return <span className="text-gray-700">{value}</span>
}

export default function SubscriptionPage() {
  const [plan, setPlan] = useState<SellerPlan>(currentSeller.plan)
  const [pendingPlan, setPendingPlan] = useState<SellerPlan | null>(null)

  const handleConfirm = () => {
    if (pendingPlan) {
      setPlan(pendingPlan)
      setPendingPlan(null)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-black tracking-tight">Subskrypcja</h1>
        <p className="text-sm text-gray-500 mt-1">Zarządzaj planem swojego konta sprzedawcy</p>
      </div>

      {/* Pending change banner */}
      {pendingPlan && (
        <div className="bg-black text-white rounded p-4 mb-8 flex items-center justify-between flex-wrap gap-4">
          <p className="text-sm">
            Zmiana planu na <span className="font-bold">{planDetails[pendingPlan].name}</span> zacznie obowiązywać od kolejnego cyklu rozliczeniowego (1. dnia miesiąca).
          </p>
          <div className="flex gap-3 shrink-0">
            <button
              onClick={handleConfirm}
              className="bg-white text-black text-xs font-bold tracking-widest px-4 py-2 hover:bg-gray-200 transition-colors"
            >
              POTWIERDŹ
            </button>
            <button
              onClick={() => setPendingPlan(null)}
              className="border border-white text-white text-xs font-bold tracking-widest px-4 py-2 hover:bg-white/10 transition-colors"
            >
              ANULUJ
            </button>
          </div>
        </div>
      )}

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {(['basic', 'pro'] as const).map((key) => {
          const details = planDetails[key]
          const isCurrent = plan === key
          return (
            <div
              key={key}
              className={`relative rounded-sm p-6 ${
                isCurrent ? 'bg-white ring-2 ring-black shadow-xl' : 'bg-gray-50'
              }`}
            >
              {isCurrent && (
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-black text-white text-xs font-bold px-2 py-1 rounded-full">
                  <span>Aktualny plan</span>
                </div>
              )}
              <h3 className="text-xl font-black tracking-tight flex items-center gap-2">
                {details.name}
                {key === 'pro' && <span className="text-yellow-500">★</span>}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{details.tagline}</p>
              <p className="mt-4 mb-1">
                <span className="text-3xl font-black">{details.price === 0 ? 'Za darmo' : `${details.price} zł`}</span>
                {details.price > 0 && <span className="text-sm text-gray-500"> / miesiąc</span>}
              </p>
              <p className="text-xs text-gray-500 mb-6">Prowizja od sprzedaży: {details.commissionRate}%</p>

              {isCurrent ? (
                <button
                  disabled
                  className="w-full border-2 border-gray-200 text-gray-400 font-bold text-sm tracking-widest py-3 cursor-not-allowed"
                >
                  TWÓJ AKTUALNY PLAN
                </button>
              ) : (
                <button
                  onClick={() => setPendingPlan(key)}
                  className={`w-full font-bold text-sm tracking-widest py-3 transition-colors ${
                    key === 'pro'
                      ? 'bg-black text-white hover:bg-gray-800'
                      : 'border-2 border-black text-black hover:bg-black hover:text-white'
                  }`}
                >
                  {key === 'pro' ? 'PRZEJDŹ NA PRO' : 'PRZEJDŹ NA BASIC'}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Promoted Listings CTA */}
      <PromotedListingsGate>
        <div className="bg-black text-white rounded p-6 mb-12 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-lg font-black tracking-tight">Zwiększ sprzedaż dzięki lepszemu pozycjonowaniu</p>
            <p className="text-sm text-gray-300 mt-1">
              Plan Pro odblokowuje promowane oferty — wyższe miejsca w wynikach i na stronie głównej, za opłatą flat fee.
            </p>
          </div>
          <PromoteCtaButton className="bg-white text-black font-bold text-sm tracking-widest px-6 py-3 hover:bg-gray-200 transition-colors shrink-0 text-center">
            ZWIĘKSZAJ SWOJĄ SPRZEDAŻ Z FASHIONHERO
          </PromoteCtaButton>
        </div>
      </PromotedListingsGate>

      {/* Feature comparison */}
      <section className="mb-12">
        <h2 className="text-lg font-black tracking-tight mb-4">Porównanie planów</h2>
        <div className="border border-gray-200 rounded overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-bold tracking-wider text-gray-500 uppercase">
                <th className="px-4 py-3">Funkcja</th>
                <th className="px-4 py-3 text-center">Basic</th>
                <th className="px-4 py-3 text-center">Pro</th>
              </tr>
            </thead>
            <tbody>
              {planFeatures.map((f) => (
                <tr key={f.label} className="border-t border-gray-100">
                  <td className="px-4 py-3 text-gray-700">{f.label}</td>
                  <td className="px-4 py-3 text-center">
                    <FeatureValue value={f.basic} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <FeatureValue value={f.pro} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Billing history */}
      <section>
        <h2 className="text-lg font-black tracking-tight mb-4">Historia rozliczeń</h2>
        <div className="border border-gray-200 rounded overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-bold tracking-wider text-gray-500 uppercase">
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Opis</th>
                <th className="px-4 py-3">Kwota</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {billingHistory.map((record) => (
                <tr key={record.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500">{record.date}</td>
                  <td className="px-4 py-3 text-gray-700">{record.description}</td>
                  <td className="px-4 py-3 font-semibold">{record.amount} zł</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded ${
                        record.status === 'paid' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {record.status === 'paid' ? 'Opłacone' : 'Nadchodzące'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
