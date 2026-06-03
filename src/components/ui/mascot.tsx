'use client'

const moods = {
  idle: { eyes: '👀', mouth: '😊', anim: 'mascot-float' },
  correct: { eyes: '😍', mouth: '😆', anim: 'mascot-wiggle' },
  wrong: { eyes: '😢', mouth: '😞', anim: 'mascot-sad' },
  star: { eyes: '⭐', mouth: '🌟', anim: 'mascot-float' },
}

export function Mascot({ mood = 'idle', size = 80 }: { mood?: keyof typeof moods; size?: number }) {
  const m = moods[mood]
  return (
    <div
      className={`inline-flex flex-col items-center select-none ${m.anim}`}
      style={{ fontSize: size }}
    >
      <div>{m.eyes}</div>
      <div>{m.mouth}</div>
    </div>
  )
}
