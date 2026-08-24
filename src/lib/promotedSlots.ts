import type { PromotionDuration } from '@/data/products'

export type Promotable = {
  id: string
  promoted: boolean
  promotionPosition?: number
  promotionDurationDays?: PromotionDuration
  promotionPurchasedAt?: string
}

/** Fixed, purchasable listing positions per category — position 1 is the most prominent. */
export const PROMOTION_POSITIONS = [1, 2, 3, 4, 5] as const

/** Flat fee by position and duration (zł). Lower position number = higher price. */
export const POSITION_PRICING: Record<number, Record<PromotionDuration, number>> = {
  1: { 7: 249, 30: 799 },
  2: { 7: 199, 30: 649 },
  3: { 7: 159, 30: 519 },
  4: { 7: 129, 30: 419 },
  5: { 7: 99, 30: 329 },
}

export function getPromotionEndsAt(
  item: Pick<Promotable, 'promotionPurchasedAt' | 'promotionDurationDays'>
): Date | null {
  if (!item.promotionPurchasedAt || !item.promotionDurationDays) return null
  const end = new Date(item.promotionPurchasedAt)
  end.setDate(end.getDate() + item.promotionDurationDays)
  return end
}

/** A purchased position only counts as "promoted" while it hasn't expired. */
export function isPromotionActive(item: Promotable, now: Date = new Date()): boolean {
  if (!item.promoted || !item.promotionPosition) return false
  const endsAt = getPromotionEndsAt(item)
  return endsAt !== null && now.getTime() < endsAt.getTime()
}

/** Active, position-ranked promotions within a scope (e.g. one category, or the whole catalog). */
export function getActivePromotions<T extends Promotable>(items: T[], now: Date = new Date()): T[] {
  return items
    .filter((item) => isPromotionActive(item, now))
    .sort((a, b) => {
      const posDiff = (a.promotionPosition ?? 99) - (b.promotionPosition ?? 99)
      if (posDiff !== 0) return posDiff
      const aTime = a.promotionPurchasedAt ? new Date(a.promotionPurchasedAt).getTime() : Infinity
      const bTime = b.promotionPurchasedAt ? new Date(b.promotionPurchasedAt).getTime() : Infinity
      return aTime - bTime
    })
}

/** Which of the 5 positions are currently occupied within a scope, and until when. */
export function getOccupiedPositions<T extends Promotable>(
  items: T[],
  now: Date = new Date()
): Map<number, Date> {
  const occupied = new Map<number, Date>()
  for (const item of items) {
    if (isPromotionActive(item, now) && item.promotionPosition) {
      const endsAt = getPromotionEndsAt(item)
      if (endsAt) occupied.set(item.promotionPosition, endsAt)
    }
  }
  return occupied
}
