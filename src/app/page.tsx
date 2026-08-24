import Link from 'next/link'
import Image from 'next/image'
import ProductCard from '@/components/ProductCard'
import { products } from '@/data/products'
import { getActivePromotions } from '@/lib/promotedSlots'

const collectionCards = [
  {
    title: 'New Arrivals',
    subtitle: 'Fresh styles, every week',
    href: '/collections/new-arrivals',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80',
  },
  {
    title: "Men's",
    subtitle: 'Performance & style',
    href: '/collections/mens',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
  },
  {
    title: "Women's",
    subtitle: 'Discover your look',
    href: '/collections/womens',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
  },
  {
    title: 'Best Sellers',
    subtitle: 'Loved by thousands',
    href: '/collections/best-sellers',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80',
  },
]

const featuredSections = [
  {
    title: 'Cloud Runner',
    subtitle: 'Lightweight. Fast. Effortless.',
    href: '/products/cloud-runner',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80',
    align: 'left',
  },
  {
    title: 'Trail Collection',
    subtitle: 'Built for the outdoors.',
    href: '/collections/mens',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=80',
    align: 'right',
  },
  {
    title: 'Sale',
    subtitle: 'Up to 50% off selected styles.',
    href: '/collections/sale',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80',
    align: 'left',
  },
]

const FAVORITES_COUNT = 8
// Carousel shows currently active, position-ranked promotions from across every category.
const HOME_PROMOTED_SLOTS = 6

export default function HomePage() {
  const promotedProducts = getActivePromotions(products).slice(0, HOME_PROMOTED_SLOTS)
  // "Our Favorites" tab — mix of all products for display
  const favorites = products.slice(0, FAVORITES_COUNT)

  return (
    <>
      {/* HERO */}
      <section className="relative h-[85vh] min-h-[500px] bg-gray-900 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
          alt="FashionHero Hero"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-white/70 text-sm tracking-[0.3em] uppercase mb-4">4,000+ Verified Sellers</p>
          <h1 className="text-white font-black text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-6">
            YOUR STYLE.<br />THEIR CRAFT.
          </h1>
          <p className="text-white/80 text-lg max-w-md mb-10">
            Discover unique fashion from Poland&apos;s top independent sellers.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link
              href="/collections/mens"
              className="bg-white text-black font-bold text-sm tracking-widest px-8 py-4 hover:bg-gray-100 transition-colors"
            >
              SHOP MEN
            </Link>
            <Link
              href="/collections/womens"
              className="bg-transparent text-white border-2 border-white font-bold text-sm tracking-widest px-8 py-4 hover:bg-white hover:text-black transition-colors"
            >
              SHOP WOMEN
            </Link>
          </div>
        </div>
      </section>

      {/* COLLECTION CARDS */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {collectionCards.map((card) => (
            <Link key={card.href} href={card.href} className="group relative overflow-hidden rounded-sm aspect-[3/4]">
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-white font-bold text-lg leading-tight">{card.title}</h3>
                <p className="text-white/80 text-xs mt-1">{card.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PROMOTED CAROUSEL — capped at 33% of homepage product slots */}
      {promotedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black tracking-tight">Promowane</h2>
            <Link href="/collections/mens" className="text-sm font-semibold tracking-widest border-b border-black pb-0.5 hover:text-gray-600 transition-colors">
              WSZYSTKIE →
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            {promotedProducts.map((product) => (
              <div key={product.id} className="w-[45%] sm:w-[30%] md:w-[calc(25%-12px)] shrink-0 snap-start">
                <ProductCard product={product} showPromoted={true} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* OUR FAVORITES */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black tracking-tight">Our Favorites</h2>
          <div className="flex gap-4">
            <button className="text-sm font-bold border-b-2 border-black pb-1 tracking-widest">NEW ARRIVALS</button>
            <Link href="/collections/best-sellers" className="text-sm text-gray-400 tracking-widest hover:text-black transition-colors">BEST SELLERS</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} showPromoted={false} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/collections/new-arrivals"
            className="inline-block border-2 border-black text-black font-bold text-sm tracking-widest px-10 py-4 hover:bg-black hover:text-white transition-colors"
          >
            EXPLORE MORE
          </Link>
        </div>
      </section>

      {/* FEATURED SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {featuredSections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group relative overflow-hidden rounded-sm flex items-center justify-start h-72 md:h-96"
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className={`relative z-10 p-8 md:p-16 ${s.align === 'right' ? 'ml-auto text-right' : ''}`}>
              <h3 className="text-white font-black text-3xl md:text-5xl leading-tight">{s.title}</h3>
              <p className="text-white/80 text-base mt-2">{s.subtitle}</p>
              <span className="inline-block mt-4 text-white text-sm font-bold tracking-widest border-b border-white pb-0.5">
                SHOP NOW →
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* VALUE PROPS */}
      <section className="border-t border-gray-100 mt-16 py-14">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { icon: '🔍', title: 'DISCOVERY', text: 'Find unique pieces you won\'t find anywhere else. 4,000+ independent sellers in one place.' },
            { icon: '✓', title: 'TRUST', text: 'Every seller is vetted. Verified reviews, transparent ratings, and buyer protection.' },
            { icon: '👗', title: 'VARIETY', text: 'From streetwear to luxury, from everyday to special occasions — all in one marketplace.' },
          ].map((item) => (
            <div key={item.title}>
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="font-black tracking-widest text-sm mb-2">{item.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
