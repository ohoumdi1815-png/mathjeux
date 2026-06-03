export function Stars({ count = 0, size = 'md' }: { count: number; size?: 'sm' | 'md' | 'lg' }) {
  const s = size === 'sm' ? 'text-lg' : size === 'md' ? 'text-2xl' : 'text-4xl'
  return (
    <div className="flex gap-1 justify-center">
      {[1, 2, 3].map((i) => (
        <span key={i} className={`${s} transition-all ${i <= count ? '' : 'opacity-20 grayscale'}`}
          style={{ animation: i <= count ? `starPop 0.3s ease-out ${i * 0.12}s both` : 'none' }}
        >⭐</span>
      ))}
    </div>
  )
}

export function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`h-2.5 flex-1 rounded-full transition-all duration-300 ${
          i < current ? 'bg-gradient-to-r from-sky-400 to-pink-400' : i === current ? 'bg-sky-200 animate-pulse' : 'bg-slate-200'
        }`} />
      ))}
    </div>
  )
}

export function Timer({ seconds, total }: { seconds: number; total: number }) {
  const pct = seconds / total
  const color = pct > 0.5 ? 'bg-sky-400' : pct > 0.25 ? 'bg-amber-400' : 'bg-red-400'
  return (
    <div className="flex items-center gap-2">
      <span>⏱️</span>
      <div className="h-2.5 flex-1 rounded-full bg-slate-200 overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-1000 ${color}`} style={{ width: `${pct * 100}%` }} />
      </div>
      <span className="min-w-[2.5rem] text-right font-bold text-slate-600 tabular-nums text-sm">{seconds}s</span>
    </div>
  )
}
