import Link from 'next/link'
import PromoteCtaButton from '@/components/seller/PromoteCtaButton'
import PromotedListingsGate from '@/components/seller/PromotedListingsGate'
import { currentSeller, dashboardKpis, recentOrders, sellerProducts } from '@/data/seller'

const statusStyles: Record<string, string> = {
  Nowe: 'bg-black text-white',
  Wysłane: 'bg-blue-600 text-white',
  Dostarczone: 'bg-green-600 text-white',
  Zwrot: 'bg-red-600 text-white',
}

function KpiCard({
  label,
  value,
  changePct,
  changeIsGood,
}: {
  label: string
  value: string
  changePct: number
  changeIsGood: boolean
}) {
  const positive = changePct >= 0
  const goodColor = changeIsGood === positive ? 'text-green-600' : 'text-red-600'

  return (
    <div className="border border-gray-200 rounded p-5">
      <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">{label}</p>
      <p className="text-2xl font-black tracking-tight">{value}</p>
      <p className={`text-xs font-semibold mt-1 ${goodColor}`}>
        {positive ? '↑' : '↓'} {Math.abs(changePct)}% vs poprzedni miesiąc
      </p>
    </div>
  )
}

export default function SellerDashboardPage() {
  const lowStockCount = sellerProducts.filter((p) => p.status === 'active' && p.stock <= 10).length
  const draftCount = sellerProducts.filter((p) => p.status === 'draft').length

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Witaj ponownie, {currentSeller.name}</h1>
          <p className="text-sm text-gray-500 mt-1">Oto podsumowanie Twojego sklepu</p>
        </div>
        <Link
          href="/seller/listings"
          className="bg-black text-white font-bold text-sm tracking-widest px-6 py-3 hover:bg-gray-800 transition-colors"
        >
          + DODAJ PRODUKT
        </Link>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
        <KpiCard
          label="Przychód (miesiąc)"
          value={`${dashboardKpis.revenueThisMonth.toLocaleString('pl-PL')} zł`}
          changePct={dashboardKpis.revenueChangePct}
          changeIsGood
        />
        <KpiCard
          label="Zamówienia"
          value={String(dashboardKpis.ordersThisMonth)}
          changePct={dashboardKpis.ordersChangePct}
          changeIsGood
        />
        <KpiCard
          label="Wskaźnik zwrotów"
          value={`${dashboardKpis.returnRatePct}%`}
          changePct={dashboardKpis.returnRateChangePct}
          changeIsGood={false}
        />
        <KpiCard
          label="Śr. wartość zamówienia"
          value={`${dashboardKpis.avgOrderValue} zł`}
          changePct={0}
          changeIsGood
        />

        {/* Promoted Listings CTA — same row as the KPIs, so it reads as part of the results */}
        <PromotedListingsGate>
          <div className="col-span-2 md:col-span-1 bg-black text-white rounded p-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold tracking-widest text-gray-300 uppercase mb-2">Promowane oferty</p>
              <p className="text-sm font-semibold leading-snug">Zwiększ sprzedaż dzięki lepszemu pozycjonowaniu</p>
            </div>
            <PromoteCtaButton className="mt-4 block w-full text-center bg-white text-black text-xs font-bold tracking-widest px-3 py-2 hover:bg-gray-200 transition-colors">
              PROMUJ PRODUKTY
            </PromoteCtaButton>
          </div>
        </PromotedListingsGate>
      </div>

      {/* Alerts */}
      {(lowStockCount > 0 || draftCount > 0) && (
        <div className="bg-gray-50 border border-gray-200 rounded p-4 mb-10 flex flex-wrap gap-x-8 gap-y-2">
          {lowStockCount > 0 && (
            <Link href="/seller/listings" className="text-sm text-gray-700 hover:text-black transition-colors flex items-center gap-2">
              <span className="text-yellow-500">⚠</span>
              <span><span className="font-bold">{lowStockCount}</span> {lowStockCount === 1 ? 'produkt ma' : 'produkty mają'} niski stan magazynowy</span>
            </Link>
          )}
          {draftCount > 0 && (
            <Link href="/seller/listings" className="text-sm text-gray-700 hover:text-black transition-colors flex items-center gap-2">
              <span className="text-gray-400">●</span>
              <span><span className="font-bold">{draftCount}</span> {draftCount === 1 ? 'oferta jest wersją roboczą' : 'oferty są wersjami roboczymi'}</span>
            </Link>
          )}
        </div>
      )}

      {/* Recent orders */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black tracking-tight">Ostatnie zamówienia</h2>
          <span className="text-sm text-gray-400">Ostatnie {recentOrders.length}</span>
        </div>
        <div className="border border-gray-200 rounded overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-bold tracking-wider text-gray-500 uppercase">
                <th className="px-4 py-3">Zamówienie</th>
                <th className="px-4 py-3">Produkt</th>
                <th className="px-4 py-3">Kupujący</th>
                <th className="px-4 py-3">Kwota</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Data</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium">{order.id}</td>
                  <td className="px-4 py-3 text-gray-700">{order.productName}</td>
                  <td className="px-4 py-3 text-gray-500">{order.buyerInitials}</td>
                  <td className="px-4 py-3 font-semibold">{order.amount} zł</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${statusStyles[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
