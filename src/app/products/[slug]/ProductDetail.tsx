'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import ProductCard from '@/components/ProductCard'
import type { Product } from '@/data/products'

type Props = {
  product: Product
  related: Product[]
  promotedRelatedIds: string[]
}

export default function ProductDetail({ product, related, promotedRelatedIds }: Props) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-8 flex items-center gap-2">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/collections/${product.category}`} className="hover:text-black transition-colors capitalize">
          {product.gender}&apos;s
        </Link>
        <span>/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        {/* Images */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-sm bg-gray-100 mb-4">
            <Image
              src={product.images[selectedImage] ?? product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {product.badge && (
              <div
                className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded ${
                  product.badge === 'SALE' ? 'bg-red-600 text-white' : 'bg-black text-white'
                }`}
              >
                {product.badge}
              </div>
            )}
          </div>
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`relative w-20 h-20 rounded overflow-hidden border-2 transition-colors ${
                  selectedImage === i ? 'border-black' : 'border-transparent'
                }`}
              >
                <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-black tracking-tight mb-1">{product.name}</h1>
          <p className="text-gray-500 text-sm mb-3">{product.color}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400 text-sm">★★★★☆</div>
            <span className="text-sm text-gray-500">312 reviews</span>
          </div>

          {/* Seller */}
          <div className="flex items-center gap-2 mb-6 p-3 bg-gray-50 rounded">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
              {product.seller[0]}
            </div>
            <div>
              <p className="text-xs text-gray-500">Sold by</p>
              <p className="text-sm font-semibold flex items-center gap-1">
                {product.seller}
                {product.sellerPro && (
                  <span className="text-xs bg-black text-white px-1 rounded">Pro</span>
                )}
              </p>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-black">{product.price} zł</span>
            {product.oldPrice && (
              <span className="text-lg text-gray-400 line-through">{product.oldPrice} zł</span>
            )}
          </div>

          {/* Color */}
          <div className="mb-4">
            <p className="text-sm font-semibold mb-2">
              Color: <span className="font-normal">{product.color}</span>
            </p>
            <div className="w-8 h-8 rounded-full border-2 border-black bg-gray-800" />
          </div>

          {/* Size */}
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <p className="text-sm font-semibold">Size</p>
              <button className="text-xs text-gray-500 underline">Size Guide</button>
            </div>
            {!selectedSize && (
              <p className="text-xs text-gray-400 mb-2">SELECT A SIZE</p>
            )}
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`border px-3 py-2 text-sm font-medium transition-colors ${
                    selectedSize === size
                      ? 'border-black bg-black text-white'
                      : 'border-gray-300 hover:border-black text-gray-700'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Shipping info */}
          <div className="bg-gray-50 rounded p-4 mb-6 space-y-2">
            <p className="text-sm font-medium flex items-center gap-2">
              <span className="text-green-600">✓</span> In Stock — Ready to Ship
            </p>
            <p className="text-sm text-gray-600">
              🚚 Free Shipping on Orders over 299 zł
            </p>
            <p className="text-sm text-gray-600">↩ Easy Returns</p>
          </div>

          {/* CTA */}
          <button
            className="w-full bg-black text-white font-bold text-sm tracking-widest py-4 hover:bg-gray-800 transition-colors mb-3 disabled:bg-gray-300 disabled:cursor-not-allowed"
            disabled={!selectedSize}
          >
            {selectedSize ? 'ADD TO CART' : 'SELECT A SIZE'}
          </button>
          <button className="w-full border-2 border-black text-black font-bold text-sm tracking-widest py-4 hover:bg-black hover:text-white transition-colors">
            ♡ ADD TO WISHLIST
          </button>

          {/* Description */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="font-bold text-sm tracking-wider mb-3">PRODUCT DETAILS</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
            <ul className="mt-4 space-y-1 text-sm text-gray-600">
              <li>Material: {product.material}</li>
              <li>Gender: {product.gender}</li>
              <li>Type: {product.type}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Zobacz również — at most 3 products, at most 1 promoted (hard cap) */}
      {related.length > 0 && (
        <section className="border-t border-gray-100 pt-12">
          <h2 className="text-xl font-black tracking-tight mb-6">Zobacz również</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} showPromoted={promotedRelatedIds.includes(p.id)} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
