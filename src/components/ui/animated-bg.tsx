'use client'

import { useEffect, useState } from 'react'

interface Shape {
  id: number
  type: 'circle' | 'triangle' | 'square' | 'star'
  x: number
  y: number
  size: number
  color: string
  speed: number
  delay: number
}

const COLORS = [
  'rgba(96, 165, 250, 0.12)',
  'rgba(244, 114, 182, 0.12)',
  'rgba(52, 211, 153, 0.10)',
  'rgba(251, 191, 36, 0.10)',
  'rgba(167, 139, 250, 0.10)',
  'rgba(251, 146, 60, 0.10)',
]

export function AnimatedBg() {
  const [shapes, setShapes] = useState<Shape[]>([])

  useEffect(() => {
    const s: Shape[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      type: (['circle', 'triangle', 'square', 'star'] as const)[Math.floor(Math.random() * 4)],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 20 + Math.random() * 40,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      speed: 8 + Math.random() * 15,
      delay: Math.random() * 5,
    }))
    setShapes(s)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {shapes.map((s) => (
        <div key={s.id}
          className="absolute animate-floatShape"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.speed}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          {s.type === 'circle' && (
            <div className="w-full h-full rounded-full" style={{ backgroundColor: s.color }} />
          )}
          {s.type === 'square' && (
            <div className="w-full h-full rounded-xl" style={{ backgroundColor: s.color, transform: 'rotate(45deg)' }} />
          )}
          {s.type === 'triangle' && (
            <div className="w-0 h-0" style={{
              borderLeft: `${s.size / 2}px solid transparent`,
              borderRight: `${s.size / 2}px solid transparent`,
              borderBottom: `${s.size}px solid ${s.color}`,
            }} />
          )}
          {s.type === 'star' && (
            <div className="w-full h-full flex items-center justify-center text-2xl" style={{ opacity: 0.2 }}>⭐</div>
          )}
        </div>
      ))}
    </div>
  )
}
