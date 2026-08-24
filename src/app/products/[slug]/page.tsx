import { notFound } from 'next/navigation'
import { getProductBySlug, products } from '@/data/products'
import { getActivePromotions } from '@/lib/promotedSlots'
import ProductDetail from './ProductDetail'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

// "Zobacz również" shows at most 3 products, with at most 1 promoted — a hard cap,
// not a ratio, per the Promoted Listings spec for this surface. The lowest active
// position among category peers wins that one slot.
const RELATED_COUNT = 3

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const categoryPeers = products.filter((p) => p.category === product.category && p.slug !== params.slug)
  const promoted = getActivePromotions(categoryPeers).slice(0, 1)
  const promotedIds = new Set(promoted.map((p) => p.id))
  const organic = categoryPeers.filter((p) => !promotedIds.has(p.id))
  const related = [...promoted, ...organic].slice(0, RELATED_COUNT)

  return <ProductDetail product={product} related={related} promotedRelatedIds={Array.from(promotedIds)} />
}
