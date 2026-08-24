import { products as allProducts, type Product } from './products'

export type SellerPlan = 'basic' | 'pro'

export type SellerProfile = {
  id: string
  name: string
  plan: SellerPlan
  verified: boolean
  joinedDate: string
  rating: number
  reviewCount: number
  logoInitial: string
}

export const currentSeller: SellerProfile = {
  id: 'urbanedgepro',
  name: 'UrbanEdgePro',
  plan: 'pro',
  verified: true,
  joinedDate: '2022-03-14',
  rating: 4.7,
  reviewCount: 1204,
  logoInitial: 'U',
}

export type PlanFeature = { label: string; basic: boolean | string; pro: boolean | string }

export const planDetails: Record<SellerPlan, { name: string; price: number; commissionRate: number; tagline: string }> = {
  basic: {
    name: 'Basic',
    price: 0,
    commissionRate: 22,
    tagline: 'Standardowe konto sprzedawcy',
  },
  pro: {
    name: 'Pro',
    price: 199,
    commissionRate: 18,
    tagline: 'Niższa prowizja i lepsza widoczność',
  },
}

export const planFeatures: PlanFeature[] = [
  { label: 'Prowizja od sprzedaży', basic: '22%', pro: '18%' },
  { label: 'Liczba aktywnych ofert', basic: 'do 50', pro: 'bez limitu' },
  { label: 'Odznaka „Pro” na profilu i ofertach', basic: false, pro: true },
  { label: 'Promowanie produktów na stronie głównej i w wynikach', basic: false, pro: true },
  { label: 'Priorytet w wynikach wyszukiwania', basic: false, pro: true },
  { label: 'Cykl wypłat', basic: 'co 14 dni', pro: 'co 7 dni' },
  { label: 'Dedykowany opiekun konta', basic: false, pro: true },
  { label: 'Raporty analityczne', basic: 'podstawowe', pro: 'zaawansowane' },
]

export type BillingRecord = {
  id: string
  date: string
  description: string
  amount: number
  status: 'paid' | 'upcoming'
}

export const billingHistory: BillingRecord[] = [
  { id: 'inv-2026-09', date: '2026-09-01', description: 'Subskrypcja Pro — wrzesień 2026', amount: 199, status: 'upcoming' },
  { id: 'inv-2026-08', date: '2026-08-01', description: 'Subskrypcja Pro — sierpień 2026', amount: 199, status: 'paid' },
  { id: 'inv-2026-07', date: '2026-07-01', description: 'Subskrypcja Pro — lipiec 2026', amount: 199, status: 'paid' },
  { id: 'inv-2026-06', date: '2026-06-01', description: 'Subskrypcja Pro — czerwiec 2026', amount: 199, status: 'paid' },
]

export type SellerProduct = Product & {
  status: 'active' | 'hidden' | 'draft'
  stock: number
  sold: number
  views: number
}

const listingMeta: Record<string, { stock: number; sold: number; views: number; status: SellerProduct['status'] }> = {
  'cloud-runner': { stock: 42, sold: 318, views: 5210, status: 'active' },
  'urban-stride': { stock: 15, sold: 96, views: 2140, status: 'active' },
  'city-hoodie': { stock: 0, sold: 210, views: 3980, status: 'active' },
  'breeze-tee': { stock: 60, sold: 145, views: 1870, status: 'active' },
  'cloud-runner-womens': { stock: 8, sold: 74, views: 1420, status: 'hidden' },
  'cozy-hoodie-womens': { stock: 22, sold: 51, views: 980, status: 'draft' },
  'breeze-slip-on-sale': { stock: 30, sold: 189, views: 2560, status: 'active' },
}

export const sellerProducts: SellerProduct[] = allProducts
  .filter((p) => p.seller === currentSeller.name)
  .map((p) => ({
    ...p,
    ...(listingMeta[p.slug] ?? { stock: 0, sold: 0, views: 0, status: 'draft' as const }),
  }))

export const dashboardKpis = {
  revenueThisMonth: 18420,
  revenueChangePct: 12.4,
  ordersThisMonth: 92,
  ordersChangePct: 8.1,
  returnRatePct: 6.2,
  returnRateChangePct: -1.3,
  avgOrderValue: 200,
}

export type RecentOrder = {
  id: string
  productName: string
  buyerInitials: string
  amount: number
  status: 'Nowe' | 'Wysłane' | 'Dostarczone' | 'Zwrot'
  date: string
}

export const recentOrders: RecentOrder[] = [
  { id: '#FH-88213', productName: 'Cloud Runner', buyerInitials: 'M.K.', amount: 479, status: 'Nowe', date: '2026-08-22' },
  { id: '#FH-88190', productName: 'Breeze Tee', buyerInitials: 'A.N.', amount: 89, status: 'Wysłane', date: '2026-08-21' },
  { id: '#FH-88144', productName: 'Urban Stride', buyerInitials: 'P.W.', amount: 299, status: 'Dostarczone', date: '2026-08-20' },
  { id: '#FH-88102', productName: 'City Hoodie', buyerInitials: 'J.L.', amount: 249, status: 'Zwrot', date: '2026-08-19' },
  { id: '#FH-88061', productName: 'Cloud Runner', buyerInitials: 'K.S.', amount: 479, status: 'Dostarczone', date: '2026-08-18' },
]
