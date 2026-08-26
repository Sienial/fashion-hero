// Mock market-price data for the seller "Trendy rynkowe" smoke test.
// No real analytics backend — everything here is deterministically generated
// so the same category/query always renders the same numbers.

export type TrendCategory = { slug: string; label: string }

export const trendCategories: TrendCategory[] = [
  { slug: 'damska', label: 'Odzież damska' },
  { slug: 'obuwie', label: 'Obuwie' },
  { slug: 'sportowa', label: 'Odzież sportowa' },
  { slug: 'bielizna', label: 'Bielizna' },
  { slug: 'torby', label: 'Torby' },
  { slug: 'bizuteria', label: 'Biżuteria' },
  { slug: 'akcesoria', label: 'Akcesoria' },
  { slug: 'wierzchnia', label: 'Odzież wierzchnia' },
]

export const monthLabels = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru']

const categoryProductNames: Record<string, string[]> = {
  damska: [
    'Sukienka midi', 'Bluzka koszulowa', 'Spódnica plisowana', 'Sweter oversize', 'Spodnie cygaretki',
    'Żakiet klasyczny', 'Top na ramiączkach', 'Kombinezon szeroki', 'Płaszczyk wiosenny', 'Legginsy modelujące',
  ],
  obuwie: [
    'Sneakersy skórzane białe', 'Botki na obcasie', 'Sandały skórzane', 'Trampki klasyczne', 'Kozaki za kolano',
    'Mokasyny zamszowe', 'Espadryle na koturnie', 'Buty sportowe biegowe', 'Balerinki lakierowane', 'Klapki basenowe',
  ],
  sportowa: [
    'Legginsy do biegania', 'Bluza treningowa', 'Top sportowy', 'Spodenki kompresyjne', 'Kurtka do biegania',
    'Getry termoaktywne', 'Bluzka na jogę', 'Szorty treningowe', 'Bluza z kapturem sport', 'Komplet dresowy',
  ],
  bielizna: [
    'Biustonosz koronkowy', 'Majtki bawełniane', 'Body modelujące', 'Piżama satynowa', 'Stanik sportowy',
    'Halka koronkowa', 'Rajstopy modelujące', 'Bokserki męskie', 'Podkoszulek termoaktywny', 'Szlafrok frotte',
  ],
  torby: [
    'Torebka na ramię', 'Plecak miejski', 'Torba shopper', 'Kuferek skórzany', 'Nerka mini',
    'Torba na laptopa', 'Listonoszka', 'Torba plażowa', 'Kosmetyczka duża', 'Walizka kabinowa',
  ],
  bizuteria: [
    'Naszyjnik z zawieszką', 'Bransoletka srebrna', 'Kolczyki koła', 'Pierścionek minimalistyczny', 'Zegarek klasyczny',
    'Sygnet męski', 'Choker srebrny', 'Komplet biżuterii', 'Broszka vintage', 'Naszyjnik warstwowy',
  ],
  akcesoria: [
    'Pasek skórzany', 'Czapka z daszkiem', 'Szalik kaszmirowy', 'Okulary przeciwsłoneczne', 'Rękawiczki skórzane',
    'Portfel męski', 'Chusta jedwabna', 'Parasolka manualna', 'Opaska do włosów', 'Etui na telefon',
  ],
  wierzchnia: [
    'Kurtka puchowa', 'Płaszcz wełniany', 'Parka zimowa', 'Kurtka przejściowa', 'Trencz klasyczny',
    'Kurtka skórzana', 'Płaszcz oversize', 'Kurtka jeansowa', 'Bomberka', 'Kurtka softshell',
  ],
}

const categoryPriceRange: Record<string, [number, number]> = {
  damska: [60, 280],
  obuwie: [120, 450],
  sportowa: [70, 260],
  bielizna: [30, 140],
  torby: [90, 500],
  bizuteria: [40, 350],
  akcesoria: [25, 220],
  wierzchnia: [180, 750],
}

// Reuses the same Unsplash photo IDs already whitelisted for next/image in data/products.ts
const UNSPLASH = {
  shoes1: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80',
  shoes2: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=200&q=80',
  shoes3: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=200&q=80',
  shoes4: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&q=80',
  shoes5: 'https://images.unsplash.com/photo-1584735175315-9d5df23be4f9?w=200&q=80',
  shoes6: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=200&q=80',
  jacket1: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80',
  jacket2: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80',
  hoodie1: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=200&q=80',
  hoodie2: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=200&q=80',
  tshirt1: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80',
  tshirt2: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=200&q=80',
  dress1: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=200&q=80',
  dress2: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=200&q=80',
  bag1: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80',
  pants1: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=200&q=80',
  pants2: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4bb1?w=200&q=80',
  sneakers1: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=200&q=80',
  sneakers2: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=200&q=80',
  winter1: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=200&q=80',
}

const categoryImages: Record<string, string[]> = {
  damska: [UNSPLASH.dress1, UNSPLASH.dress2, UNSPLASH.tshirt1, UNSPLASH.tshirt2],
  obuwie: [
    UNSPLASH.shoes1, UNSPLASH.shoes2, UNSPLASH.shoes3, UNSPLASH.shoes4,
    UNSPLASH.shoes5, UNSPLASH.shoes6, UNSPLASH.sneakers1, UNSPLASH.sneakers2,
  ],
  sportowa: [UNSPLASH.tshirt1, UNSPLASH.tshirt2, UNSPLASH.pants1, UNSPLASH.pants2, UNSPLASH.hoodie1, UNSPLASH.hoodie2],
  bielizna: [UNSPLASH.tshirt1, UNSPLASH.tshirt2],
  torby: [UNSPLASH.bag1],
  bizuteria: [UNSPLASH.dress1, UNSPLASH.tshirt2],
  akcesoria: [UNSPLASH.bag1, UNSPLASH.tshirt1],
  wierzchnia: [UNSPLASH.jacket1, UNSPLASH.jacket2, UNSPLASH.winter1, UNSPLASH.hoodie1, UNSPLASH.hoodie2],
}

function mulberry32(seed: number) {
  let t = seed
  return function () {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function hashString(input: string): number {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (Math.imul(31, h) + input.charCodeAt(i)) | 0
  }
  return h >>> 0
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

function buildMonthlyWalk(seed: number, basePrice: number, volatility = 0.06): number[] {
  const rnd = mulberry32(seed)
  const values: number[] = []
  let current = basePrice
  for (let i = 0; i < 12; i++) {
    const drift = (rnd() - 0.5) * 2 * volatility
    current = Math.max(5, current * (1 + drift))
    values.push(round2(current))
  }
  return values
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 !== 0 ? sorted[mid] : round2((sorted[mid - 1] + sorted[mid]) / 2)
}

export type TopProduct = {
  id: string
  name: string
  image: string
  price: number
  changePct: number
  history: number[]
}

function buildTopProducts(categorySlug: string): TopProduct[] {
  const names = categoryProductNames[categorySlug]
  const images = categoryImages[categorySlug]
  const [min, max] = categoryPriceRange[categorySlug]
  return names
    .map((name, index) => {
      const seed = hashString(`${categorySlug}-${index}-${name}`)
      const rnd = mulberry32(seed)
      const basePrice = round2(min + rnd() * (max - min))
      const history = buildMonthlyWalk(seed + 1, basePrice)
      const price = history[11]
      const prev = history[10]
      const changePct = round2(((price - prev) / prev) * 100)
      const image = images[index % images.length]
      return { id: `${categorySlug}-${index}`, name, image, price, changePct, history }
    })
    .sort((a, b) => b.price - a.price)
}

export const top10ByCategory: Record<string, TopProduct[]> = Object.fromEntries(
  trendCategories.map((c) => [c.slug, buildTopProducts(c.slug)])
)

export type MonthlyPoint = { label: string; price: number }

export type LookalikeResult = {
  query: string
  monthly: MonthlyPoint[]
  median: number
  min: number
  max: number
  userPrice: number
  deviationPct: number
  /** true when this query isn't the one product unlocked in the demo — the
   *  caller should render the numbers blurred behind a paywall overlay. */
  locked: boolean
}

export const DEMO_LOOKALIKE_QUERY = 'sneakersy skórzane białe damskie 38'
const EXAMPLE_MONTHLY = [279, 265, 219, 245, 270, 285, 293, 310, 340, 420, 300, 305]
const EXAMPLE_USER_PRICE = 349

function normalizeQuery(q: string): string {
  return q.trim().toLowerCase()
}

export function getLookalikeResult(query: string): LookalikeResult | null {
  const normalized = normalizeQuery(query)
  if (!normalized) return null

  const isDemoProduct = normalized === DEMO_LOOKALIKE_QUERY
  let monthlyValues: number[]
  let userPrice: number

  if (isDemoProduct) {
    monthlyValues = EXAMPLE_MONTHLY
    userPrice = EXAMPLE_USER_PRICE
  } else {
    // Any other query still renders a (locked/blurred) teaser card so the
    // search visibly "works" — just not with real numbers.
    const seed = hashString(normalized)
    const rnd = mulberry32(seed)
    const basePrice = round2(40 + rnd() * 560)
    monthlyValues = buildMonthlyWalk(seed + 7, basePrice, 0.09)
    const med = median(monthlyValues)
    const deviation = rnd() * 0.7 - 0.3 // -30%..+40% vs. median
    userPrice = round2(med * (1 + deviation))
  }

  const med = median(monthlyValues)

  return {
    query,
    monthly: monthLabels.map((label, i) => ({ label, price: monthlyValues[i] })),
    median: med,
    min: Math.min(...monthlyValues),
    max: Math.max(...monthlyValues),
    userPrice,
    deviationPct: round2(((userPrice - med) / med) * 100),
    locked: !isDemoProduct,
  }
}

export function formatPLN(value: number): string {
  return `${value.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} zł`
}

export function formatPctChange(value: number, decimals = 2): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toLocaleString('pl-PL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}%`
}
