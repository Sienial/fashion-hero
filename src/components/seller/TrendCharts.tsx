import type { MonthlyPoint } from '@/data/marketTrends'

export function Sparkline({ data, width = 96, height = 32 }: { data: number[]; width?: number; height?: number }) {
  if (data.length === 0) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const stepX = width / (data.length - 1)
  const points = data
    .map((v, i) => `${(i * stepX).toFixed(1)},${(height - ((v - min) / range) * height).toFixed(1)}`)
    .join(' ')
  const trendUp = data[data.length - 1] >= data[0]

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Zmiana ceny w ostatnich 12 miesiącach"
    >
      <polyline
        points={points}
        fill="none"
        stroke={trendUp ? '#16a34a' : '#dc2626'}
        strokeWidth={1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function MonthlyBarChart({ data, userPrice }: { data: MonthlyPoint[]; userPrice?: number }) {
  const width = 640
  const height = 200
  const paddingTop = 8
  const paddingBottom = 24
  const chartHeight = height - paddingTop - paddingBottom
  const barGap = 8
  const barWidth = (width - barGap * (data.length - 1)) / data.length

  const values = data.map((d) => d.price)
  const max = Math.max(...values, userPrice ?? 0) || 1
  const yFor = (v: number) => paddingTop + chartHeight - (v / max) * chartHeight

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Ceny w ostatnich 12 miesiącach">
      {userPrice !== undefined && (
        <g>
          <line
            x1={0}
            x2={width}
            y1={yFor(userPrice)}
            y2={yFor(userPrice)}
            stroke="#111827"
            strokeDasharray="4 4"
            strokeWidth={1}
          />
          <text x={width} y={yFor(userPrice) - 4} textAnchor="end" fontSize="10" fill="#111827">
            Twoja cena
          </text>
        </g>
      )}
      {data.map((d, i) => {
        const x = i * (barWidth + barGap)
        const barHeight = (d.price / max) * chartHeight
        const y = paddingTop + chartHeight - barHeight
        return (
          <g key={`${d.label}-${i}`}>
            <title>{`${d.label}: ${d.price.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} zł`}</title>
            <rect x={x} y={y} width={barWidth} height={barHeight} fill="#111827" rx={2} />
            <text x={x + barWidth / 2} y={height - 6} textAnchor="middle" fontSize="10" fill="#6b7280">
              {d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
