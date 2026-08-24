'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="font-black text-2xl tracking-tight mb-4">
              FASHION<span className="text-gray-500">HERO</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Discover 4,000+ verified sellers. Your style, their craft.
            </p>
            <div className="flex gap-4 mt-6">
              {['Instagram', 'TikTok', 'Facebook', 'X'].map((s) => (
                <a key={s} href="#" className="text-gray-500 hover:text-white text-xs transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-sm tracking-widest mb-4">SHOP</h4>
            <ul className="space-y-2">
              {[
                { href: '/collections/mens', label: "Men's" },
                { href: '/collections/womens', label: "Women's" },
                { href: '/collections/sale', label: 'Sale' },
                { href: '/collections/new-arrivals', label: 'New Arrivals' },
                { href: '/collections/best-sellers', label: 'Best Sellers' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-sm tracking-widest mb-4">HELP</h4>
            <ul className="space-y-2">
              {['FAQ', 'Returns & Exchanges', 'Shipping Info', 'Contact Us', 'Size Guide'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-sm tracking-widest mb-4">STAY IN THE LOOP</h4>
            <p className="text-gray-400 text-sm mb-4">New drops and exclusive deals straight to your inbox.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-gray-900 border border-gray-700 text-white text-sm px-3 py-2 rounded focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                className="bg-white text-black text-sm font-semibold px-4 py-2 rounded hover:bg-gray-200 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">© 2025 FashionHero. All rights reserved.</p>
          <p className="text-gray-500 text-xs">Committed to sustainable fashion.</p>
        </div>
      </div>
    </footer>
  )
}
