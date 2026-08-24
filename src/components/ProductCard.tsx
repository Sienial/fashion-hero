import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/data/products'

type Props = {
  product: Product
  showPromoted?: boolean
}

export default function ProductCard({ product, showPromoted = true }: Props) {
  const isPromoted = product.promoted && showPromoted

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-sm bg-gray-50">
        {/* Badges stack top-left so they never collide, even on narrow carousel cards */}
        <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1">
          {isPromoted && (
            <div
              className="flex items-center gap-1 bg-gray-100/95 text-gray-600 text-[11px] font-semibold px-1.5 py-0.5 rounded"
              title="Płatna promocja sprzedawcy — pozycja została zakupiona i nie oznacza rekomendacji FashionHero."
            >
              <span>Sponsorowane</span>
              <span className="text-gray-400" aria-hidden="true">ⓘ</span>
            </div>
          )}
          {product.badge && (
            <div
              className={`text-xs font-bold px-2 py-1 rounded ${
                product.badge === 'SALE'
                  ? 'bg-red-600 text-white'
                  : product.badge === 'NEW'
                  ? 'bg-black text-white'
                  : 'bg-gray-900 text-white'
              }`}
            >
              {product.badge}
            </div>
          )}
        </div>

        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          {/* Quick view overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
            <span className="bg-white text-black text-xs font-bold px-4 py-2 tracking-widest">
              QUICK VIEW
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <div className="flex justify-between items-start gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold truncate text-gray-900">{product.name}</h3>
              <p className="text-xs mt-0.5 truncate text-gray-500">{product.color}</p>
              <p className="text-xs mt-1 text-gray-500">
                Sold by <span className="font-medium">{product.seller}</span>
                {product.sellerPro && (
                  <span className="ml-1 text-xs bg-black text-white px-1 rounded">Pro</span>
                )}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-bold text-gray-900">{product.price} zł</p>
              {product.oldPrice && (
                <p className="text-xs text-gray-400 line-through">{product.oldPrice} zł</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
