import { notFound } from 'next/navigation'
import ProductCard from '@/components/ProductCard'
import { products, categories } from '@/data/products'
import { getActivePromotions } from '@/lib/promotedSlots'
import Link from 'next/link'

type Props = { params: { slug: string } }

const categoryLabels: Record<string, string> = {
  mens: "Men's Collection",
  womens: "Women's Collection",
  sale: 'Sale',
  'new-arrivals': 'New Arrivals',
  'best-sellers': 'Best Sellers',
}

const types = ['Runner', 'Trainer', 'Sneaker', 'Jacket', 'Hoodie', 'Pants', 'Dress', 'T-Shirt', 'Hiker', 'Bag', 'Set']

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }))
}

export default function CategoryPage({ params }: Props) {
  const { slug } = params
  if (!categoryLabels[slug]) notFound()

  const allProducts = products.filter((p) => p.category === slug)
  // Purchased positions (1-5) that are currently active, ranked low-to-high. A lapsed
  // (expired) promotion simply reverts to organic — no separate "losing" state anymore.
  const promotedSlice = getActivePromotions(allProducts)
  const promotedIds = new Set(promotedSlice.map((p) => p.id))
  const rest = allProducts.filter((p) => !promotedIds.has(p.id))

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black">{categoryLabels[slug]}</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className="w-full md:w-56 shrink-0">
          <h3 className="font-black text-sm tracking-widest mb-5">FILTERS</h3>

          {/* Price */}
          <div className="mb-6">
            <h4 className="text-xs font-bold tracking-wider text-gray-500 mb-3 uppercase">Price</h4>
            <div className="space-y-2">
              {['Under 199 zł', '199–399 zł', 'Over 399 zł'].map((r) => (
                <label key={r} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer hover:text-black">
                  <input type="checkbox" className="rounded border-gray-300" />
                  {r}
                </label>
              ))}
            </div>
          </div>

          {/* Type */}
          <div className="mb-6">
            <h4 className="text-xs font-bold tracking-wider text-gray-500 mb-3 uppercase">Type</h4>
            <div className="space-y-2">
              {types.map((t) => (
                <label key={t} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer hover:text-black">
                  <input type="checkbox" className="rounded border-gray-300" />
                  {t}
                </label>
              ))}
            </div>
          </div>

          {/* Seller */}
          <div className="mb-6">
            <h4 className="text-xs font-bold tracking-wider text-gray-500 mb-3 uppercase">Seller</h4>
            <div className="space-y-2">
              {['UrbanEdgePro', 'SportPeakPro', 'Bella DonnaPro', 'StyleLoftPro', 'OutdoorStylePro', 'ModnaStyle'].map((s) => (
                <label key={s} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer hover:text-black">
                  <input type="checkbox" className="rounded border-gray-300" />
                  {s}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-black tracking-tight">{categoryLabels[slug]}</h1>
              <p className="text-sm text-gray-500 mt-1">{allProducts.length} products</p>
            </div>
            <select className="border border-gray-300 text-sm px-3 py-2 rounded bg-white focus:outline-none focus:border-black">
              <option>Sort: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>

          {/* Promoted listings — capped at ≤33% of this category's products, ranked by package + purchase order */}
          {promotedSlice.length > 0 && (
            <div className="mb-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {promotedSlice.map((product) => (
                  <ProductCard key={product.id} product={product} showPromoted={true} />
                ))}
              </div>
              {rest.length > 0 && (
                <div className="border-t border-gray-200 mt-8 pt-2">
                  <p className="text-xs text-gray-400 tracking-wider mb-6">WSZYSTKIE PRODUKTY</p>
                </div>
              )}
            </div>
          )}

          {/* Regular products grid */}
          {rest.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {rest.map((product) => (
                <ProductCard key={product.id} product={product} showPromoted={false} />
              ))}
            </div>
          )}

          {allProducts.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg font-medium">No products found</p>
              <Link href="/" className="mt-4 inline-block text-sm underline text-black">Back to home</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
