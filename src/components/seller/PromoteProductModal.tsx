'use client'
import { useEffect, useMemo, useState } from 'react'
import { products as allProducts, categories, type PromotionDuration } from '@/data/products'
import { PROMOTION_POSITIONS, POSITION_PRICING, getOccupiedPositions, isPromotionActive } from '@/lib/promotedSlots'
import { usePromotionModal } from './PromotionModalContext'
import { useSellerProducts } from './SellerProductsContext'

const categoryLabel = (slug: string) => categories.find((c) => c.slug === slug)?.label ?? slug

export default function PromoteProductModal() {
  const { isOpen, closeModal } = usePromotionModal()
  const { products, setProducts } = useSellerProducts()

  const [selectedProductId, setSelectedProductId] = useState('')
  const [selectedDuration, setSelectedDuration] = useState<PromotionDuration>(7)
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null)

  const promotableProducts = useMemo(
    () => products.filter((p) => p.status === 'active' && !isPromotionActive(p)),
    [products]
  )

  // Reset the flow to a sensible default every time the modal is (re)opened
  useEffect(() => {
    if (isOpen) {
      setSelectedProductId(promotableProducts[0]?.id ?? '')
      setSelectedDuration(7)
      setSelectedPosition(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  const selectedProduct = promotableProducts.find((p) => p.id === selectedProductId) ?? null

  const occupiedPositions = useMemo(() => {
    if (!selectedProduct) return new Map<number, Date>()
    const categoryPeers = allProducts.filter(
      (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
    )
    return getOccupiedPositions(categoryPeers)
  }, [selectedProduct])

  const handleProductChange = (id: string) => {
    setSelectedProductId(id)
    setSelectedPosition(null)
  }

  const handlePurchase = () => {
    if (!selectedProduct || !selectedPosition) return
    setProducts((prev) =>
      prev.map((p) =>
        p.id === selectedProduct.id
          ? {
              ...p,
              promoted: true,
              promotionPosition: selectedPosition,
              promotionDurationDays: selectedDuration,
              promotionPurchasedAt: new Date().toISOString(),
            }
          : p
      )
    )
    closeModal()
  }

  if (!isOpen) return null

  const totalPrice = selectedPosition ? POSITION_PRICING[selectedPosition][selectedDuration] : null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-sm max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-black tracking-tight">Promuj produkt</h2>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-black text-xl leading-none"
            aria-label="Zamknij"
          >
            ×
          </button>
        </div>
        <p className="text-xs text-gray-500 mb-4">
          Flat fee za konkretne miejsce na liście — nie CPC, nie prowizja. Wybierz pozycję i czas trwania; zajęte
          miejsca zwalniają się automatycznie po wygaśnięciu.
        </p>

        {promotableProducts.length === 0 ? (
          <p className="text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded p-4">
            Brak aktywnych ofert do promowania — wszystkie są już promowane albo nie są aktywne.
          </p>
        ) : (
          <>
            <div className="mb-4">
              <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">Produkt</label>
              <select
                value={selectedProductId}
                onChange={(e) => handleProductChange(e.target.value)}
                className="w-full border border-gray-300 text-sm px-3 py-2 rounded bg-white focus:outline-none focus:border-black"
              >
                {promotableProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.color}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">
                Czas trwania
              </label>
              <div className="grid grid-cols-2 gap-2">
                {([7, 30] as const).map((duration) => (
                  <button
                    key={duration}
                    type="button"
                    onClick={() => setSelectedDuration(duration)}
                    className={`border rounded py-2 text-sm font-bold transition-colors ${
                      selectedDuration === duration
                        ? 'border-black ring-1 ring-black'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {duration} dni
                  </button>
                ))}
              </div>
            </div>

            <label className="text-xs font-bold tracking-wider text-gray-500 uppercase block mb-1">
              Pozycja w kategorii „{selectedProduct ? categoryLabel(selectedProduct.category) : ''}”
            </label>
            <div className="space-y-2 mb-6">
              {PROMOTION_POSITIONS.map((position) => {
                const occupiedUntil = occupiedPositions.get(position)
                const isOccupied = Boolean(occupiedUntil)
                const isSelected = selectedPosition === position
                const price = POSITION_PRICING[position][selectedDuration]

                return (
                  <button
                    key={position}
                    type="button"
                    disabled={isOccupied}
                    onClick={() => setSelectedPosition(position)}
                    className={`w-full flex items-center justify-between border rounded p-3 text-left transition-colors ${
                      isOccupied
                        ? 'border-gray-100 bg-gray-50 cursor-not-allowed'
                        : isSelected
                        ? 'border-black ring-1 ring-black'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <div>
                      <p className={`text-sm font-bold ${isOccupied ? 'text-gray-400' : ''}`}>Pozycja {position}</p>
                      {isOccupied ? (
                        <p className="text-xs text-gray-400">Zajęte do {occupiedUntil!.toLocaleDateString('pl-PL')}</p>
                      ) : (
                        <p className="text-xs text-gray-500">Wolne</p>
                      )}
                    </div>
                    <span className={`text-sm font-black ${isOccupied ? 'text-gray-300' : ''}`}>{price} zł</span>
                  </button>
                )
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handlePurchase}
                disabled={!selectedPosition}
                className="flex-1 bg-black text-white font-bold text-sm tracking-widest py-3 hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {totalPrice ? `KUP ZA ${totalPrice} ZŁ` : 'WYBIERZ POZYCJĘ'}
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="border-2 border-black text-black font-bold text-sm tracking-widest px-6 hover:bg-black hover:text-white transition-colors"
              >
                ANULUJ
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
