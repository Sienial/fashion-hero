'use client'

type Props = {
  isOpen: boolean
  onClose: () => void
}

export default function TrendsPaywallModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-sm max-w-sm w-full p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black tracking-tight">Trendy rynkowe — pełny dostęp</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-black text-xl leading-none" aria-label="Zamknij">
            ×
          </button>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Pełne dane o cenach konkurencji — Top 10 w każdej kategorii i nielimitowane wyszukiwania look-alike.
        </p>
        <div className="bg-gray-50 rounded p-5 text-center mb-6">
          <p className="text-3xl font-black tracking-tight">199 zł</p>
          <p className="text-xs text-gray-500 mt-1">/ miesiąc</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full border-2 border-black text-black font-bold text-sm tracking-widest py-3 hover:bg-black hover:text-white transition-colors"
        >
          ZAMKNIJ
        </button>
      </div>
    </div>
  )
}
