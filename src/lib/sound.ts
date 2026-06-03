export function playCorrect() {
  try {
    const ctx = new AudioContext()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.connect(g)
    g.connect(ctx.destination)
    o.type = 'sine'
    g.gain.setValueAtTime(0.3, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
    o.frequency.setValueAtTime(523, ctx.currentTime)
    o.frequency.setValueAtTime(659, ctx.currentTime + 0.1)
    o.frequency.setValueAtTime(784, ctx.currentTime + 0.2)
    o.start(ctx.currentTime)
    o.stop(ctx.currentTime + 0.3)
  } catch { }
}

export function playWrong() {
  try {
    const ctx = new AudioContext()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.connect(g)
    g.connect(ctx.destination)
    o.type = 'sawtooth'
    g.gain.setValueAtTime(0.2, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
    o.frequency.setValueAtTime(300, ctx.currentTime)
    o.frequency.setValueAtTime(200, ctx.currentTime + 0.15)
    o.start(ctx.currentTime)
    o.stop(ctx.currentTime + 0.3)
  } catch { }
}

export function playStar() {
  try {
    const ctx = new AudioContext()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.connect(g)
    g.connect(ctx.destination)
    o.type = 'sine'
    g.gain.setValueAtTime(0.2, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5)
    o.frequency.setValueAtTime(880, ctx.currentTime)
    o.frequency.setValueAtTime(1108, ctx.currentTime + 0.15)
    o.frequency.setValueAtTime(1318, ctx.currentTime + 0.3)
    o.start(ctx.currentTime)
    o.stop(ctx.currentTime + 0.5)
  } catch { }
}

export function playVictory() {
  try {
    const ctx = new AudioContext()
    const notes = [523, 659, 784, 1047]
    notes.forEach((freq, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.connect(g)
      g.connect(ctx.destination)
      o.type = 'sine'
      const t = ctx.currentTime + i * 0.15
      g.gain.setValueAtTime(0.25, t)
      g.gain.exponentialRampToValueAtTime(0.01, t + 0.2)
      o.frequency.setValueAtTime(freq, t)
      o.start(t)
      o.stop(t + 0.2)
    })
  } catch { }
}
