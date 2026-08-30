'use client'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { categories } from '@/data/products'
import { currentSeller, type SellerProduct } from '@/data/seller'
import { getPromotionEndsAt, isPromotionActive } from '@/lib/promotedSlots'
import PromoteCtaButton from '@/components/seller/PromoteCtaButton'
import PromotedListingsGate from '@/components/seller/PromotedListingsGate'
import { useSellerProducts } from '@/components/seller/SellerProductsContext'

type StatusFilter = 'all' | SellerProduct['status']

const statusLabels: Record<SellerProduct['status'], string> = {
  active: 'Aktywna',
  hidden: 'Ukryta',
  draft: 'Robocza',
}

const statusStyles: Record<SellerProduct['status'], string> = {
  active: 'bg-green-600 text-white',
  hidden: 'bg-gray-400 text-white',
  draft: 'bg-gray-200 text-gray-600',
}

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80'

type NewProductForm = {
  name: string
  color: string
  category: SellerProduct['category']
  price: string
  stock: string
  imageUrl: string
  material: string
  gender: SellerProduct['gender']
  sizes: string
}

const emptyForm: NewProductForm = {
  name: '',
  color: '',
  category: 'mens',
  price: '',
  stock: '',
  imageUrl: '',
  material: '',
  gender: 'Unisex',
  sizes: '',
}

export default function ListingsPage() {
  const { products, setProducts } = useSellerProducts()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [form, setForm] = useState<NewProductForm>(emptyForm)

  const isPro = currentSeller.plan === 'pro'

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [products, search, statusFilter])

  const toggleStatus = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'hidden' ? 'active' : p.status === 'active' ? 'hidden' : p.status }
          : p
      )
    )
  }

  const endPromotion = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, promoted: false, promotionPosition: undefined, promotionDurationDays: undefined, promotionPurchasedAt: undefined }
          : p
      )
    )
  }

  const removeProduct = (id: string, name: string) => {
    if (window.confirm(`Usunąć „${name}” z oferty? Tej operacji nie można cofnąć.`)) {
      setProducts((prev) => prev.filter((p) => p.id !== id))
    }
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    const slug = `${form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`
    const price = Number(form.price) || 0
    const stock = Number(form.stock) || 0
    const image = form.imageUrl.trim() || PLACEHOLDER_IMAGE

    const newProduct: SellerProduct = {
      id: `new-${Date.now()}`,
      slug,
      name: form.name,
      color: form.color || 'N/A',
      seller: currentSeller.name,
      sellerPro: isPro,
      price,
      category: form.category,
      type: form.category,
      image,
      images: [image],
      description: '',
      promoted: false,
      sizes: form.sizes ? form.sizes.split(',').map((s) => s.trim()).filter(Boolean) : [],
      material: form.material || 'N/A',
      gender: form.gender,
      status: 'draft',
      stock,
      sold: 0,
      views: 0,
    }

    setProducts((prev) => [newProduct, ...prev])
    setForm(emptyForm)
    setShowAddModal(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Moje oferty</h1>
          <p className="text-sm text-gray-500 mt-1">{products.length} produktów w Twoim sklepie</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-black text-white font-bold text-sm tracking-widest px-6 py-3 hover:bg-gray-800 transition-colors"
        >
          + DODAJ PRODUKT
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Szukaj po nazwie produktu…"
          className="flex-1 border border-gray-300 text-sm px-3 py-2 rounded focus:outline-none focus:border-black"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
          className="border border-gray-300 text-sm px-3 py-2 rounded bg-white focus:outline-none focus:border-black"
        >
          <option value="all">Wszystkie statusy</option>
          <option value="active">Aktywne</option>
          <option value="hidden">Ukryte</option>
          <option value="draft">Robocze</option>
        </select>
      </div>

      {/* Promoted Listings CTA — deliberately its own block, not buried in the table */}
      <PromotedListingsGate>
        <div className="bg-black text-white rounded p-6 mb-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-lg font-black tracking-tight">Zwiększ sprzedaż dzięki lepszemu pozycjonowaniu</p>
            <p className="text-sm text-gray-300 mt-1">
              Promowane oferty pojawiają się wyżej w wynikach kategorii i na stronie głównej.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Flat fee za konkretną pozycję (1–5) i czas trwania (7 lub 30 dni) — nie CPC ani prowizja.
            </p>
          </div>
          <PromoteCtaButton className="bg-white text-black font-bold text-sm tracking-widest px-6 py-3 hover:bg-gray-200 transition-colors shrink-0">
            PROMUJ PRODUKT
          </PromoteCtaButton>
        </div>
      </PromotedListingsGate>

      {/* Table */}
      {filtered.length > 0 ? (
        <div className="border border-gray-200 rounded overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-bold tracking-wider text-gray-500 uppercase">
                <th className="px-4 py-3">Produkt</th>
                <th className="px-4 py-3">Cena</th>
                <th className="px-4 py-3">Stan</th>
                <th className="px-4 py-3">Sprzedano</th>
                <th className="px-4 py-3">Wyświetlenia</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Akcje</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => {
                const promotionActive = isPromotionActive(product)
                const endsAt = promotionActive ? getPromotionEndsAt(product) : null
                return (
                  <tr key={product.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded overflow-hidden bg-gray-100 shrink-0">
                          <Image src={product.image} alt={product.name} fill className="object-cover" sizes="48px" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold truncate">{product.name}</p>
                          <p className="text-xs text-gray-500 truncate">{product.color}</p>
                          {promotionActive && (
                            <p className="text-[11px] font-semibold mt-0.5 flex items-center gap-1.5 flex-wrap">
                              <span className="text-green-600">● Wyświetlane</span>
                              <span className="text-gray-400 font-normal">
                                Pozycja {product.promotionPosition} · do {endsAt?.toLocaleDateString('pl-PL')}
                              </span>
                              <button
                                onClick={() => endPromotion(product.id)}
                                className="text-gray-300 hover:text-red-600 transition-colors font-normal underline"
                              >
                                zakończ
                              </button>
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold whitespace-nowrap">{product.price} zł</td>
                    <td className="px-4 py-3">
                      {product.stock === 0 ? (
                        <span className="text-red-600 font-semibold">Brak</span>
                      ) : product.stock <= 10 ? (
                        <span className="text-yellow-600 font-semibold">{product.stock} szt.</span>
                      ) : (
                        <span className="text-gray-700">{product.stock} szt.</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{product.sold}</td>
                    <td className="px-4 py-3 text-gray-500">{product.views.toLocaleString('pl-PL')}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded ${statusStyles[product.status]}`}>
                        {statusLabels[product.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                        <button
                          onClick={() => toggleStatus(product.id)}
                          disabled={product.status === 'draft'}
                          className="text-xs font-bold tracking-wider text-gray-600 hover:text-black transition-colors disabled:text-gray-300 disabled:cursor-not-allowed"
                        >
                          {product.status === 'active' ? 'UKRYJ' : product.status === 'hidden' ? 'POKAŻ' : '—'}
                        </button>
                        <button
                          onClick={() => removeProduct(product.id, product.name)}
                          className="text-xs font-bold tracking-wider text-red-600 hover:text-red-800 transition-colors"
                        >
                          USUŃ
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400 border border-gray-200 rounded">
          <p className="text-lg font-medium">Brak produktów spełniających kryteria</p>
          <p className="text-sm mt-1">Zmień filtry albo dodaj nowy produkt.</p>
        </div>
      )}

      {/* Add product modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-sm max-w-lg w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-black tracking-tight">Dodaj nowy produkt</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-black text-xl leading-none"
                aria-label="Zamknij"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">Nazwa produktu</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 text-sm px-3 py-2 rounded focus:outline-none focus:border-black"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">Kolor</label>
                  <input
                    type="text"
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="w-full border border-gray-300 text-sm px-3 py-2 rounded focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">Kategoria</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as SellerProduct['category'] })}
                    className="w-full border border-gray-300 text-sm px-3 py-2 rounded bg-white focus:outline-none focus:border-black"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">Cena (zł)</label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="1"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full border border-gray-300 text-sm px-3 py-2 rounded focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">Stan magazynowy</label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-full border border-gray-300 text-sm px-3 py-2 rounded focus:outline-none focus:border-black"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">
                  URL zdjęcia <span className="normal-case font-normal text-gray-400">(opcjonalnie)</span>
                </label>
                <input
                  type="url"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="https://…"
                  className="w-full border border-gray-300 text-sm px-3 py-2 rounded focus:outline-none focus:border-black"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">Materiał</label>
                  <input
                    type="text"
                    value={form.material}
                    onChange={(e) => setForm({ ...form, material: e.target.value })}
                    className="w-full border border-gray-300 text-sm px-3 py-2 rounded focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">Płeć</label>
                  <select
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value as SellerProduct['gender'] })}
                    className="w-full border border-gray-300 text-sm px-3 py-2 rounded bg-white focus:outline-none focus:border-black"
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">
                  Rozmiary <span className="normal-case font-normal text-gray-400">(oddziel przecinkami)</span>
                </label>
                <input
                  type="text"
                  value={form.sizes}
                  onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                  placeholder="S, M, L, XL"
                  className="w-full border border-gray-300 text-sm px-3 py-2 rounded focus:outline-none focus:border-black"
                />
              </div>
              <p className="text-xs text-gray-400">Nowy produkt zostanie dodany jako wersja robocza — opublikuj go z listy ofert, gdy będzie gotowy.</p>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-black text-white font-bold text-sm tracking-widest py-3 hover:bg-gray-800 transition-colors"
                >
                  ZAPISZ JAKO WERSJĘ ROBOCZĄ
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="border-2 border-black text-black font-bold text-sm tracking-widest px-6 hover:bg-black hover:text-white transition-colors"
                >
                  ANULUJ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
