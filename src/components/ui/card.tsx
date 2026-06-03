import type { ReactNode } from 'react'

export function Card({ children, className = '', hover = false }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`rounded-3xl bg-white/90 border border-white/60 shadow-lg ${hover ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl' : ''} backdrop-blur-sm ${className}`}>
      {children}
    </div>
  )
}
