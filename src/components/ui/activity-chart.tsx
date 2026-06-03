'use client'

interface ActivityChartProps {
  history: { date: string; count: number }[]
}

export function ActivityChart({ history }: ActivityChartProps) {
  if (history.length === 0) return null

  const grouped = history.reduce<Record<string, number>>((acc, h) => {
    acc[h.date] = (acc[h.date] || 0) + h.count
    return acc
  }, {})

  const dates = Object.keys(grouped).sort()
  const max = Math.max(...Object.values(grouped), 1)

  const w = 280
  const h = 120
  const pad = 10
  const bw = Math.max((w - pad * 2) / Math.max(dates.length, 1) - 2, 4)

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-xs mx-auto">
      {dates.map((date, i) => {
        const barH = (grouped[date] / max) * (h - pad * 2)
        const x = pad + i * (bw + 2)
        return (
          <g key={date}>
            <rect x={x} y={h - pad - barH} width={bw} height={Math.max(barH, 2)}
              rx={3} className="fill-pink-300 hover:fill-pink-400 transition-all" />
            {dates.length <= 14 && (
              <text x={x + bw / 2} y={h - 2} textAnchor="middle"
                className="fill-slate-400 text-[7px] font-medium">
                {date.slice(5)}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
