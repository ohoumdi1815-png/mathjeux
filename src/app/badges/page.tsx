'use client'

import Link from 'next/link'
import { useGameStore } from '@/stores/game-store'
import { badges } from '@/lib/badges'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Lock } from 'lucide-react'

export default function BadgesPage() {
  const { getBadgeProgress } = useGameStore()
  const stats = getBadgeProgress()

  const unlocked = badges.filter((b) => b.condition(stats))
  const locked = badges.filter((b) => !b.condition(stats))

  return (
    <div className="space-y-6 animate-fadeIn">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-sky-500">
        <ArrowLeft className="h-4 w-4" /> Retour
      </Link>

      <div className="text-center">
        <h1 className="text-2xl font-black text-slate-800">🏆 Mes Badges</h1>
        <p className="text-sm text-slate-400 mt-1">{unlocked.length} / {badges.length} débloqués</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-2xl mx-auto">
        {unlocked.map((badge, i) => (
          <div
            key={badge.id}
            className="badge-unlock rounded-2xl bg-gradient-to-br from-sky-50 to-pink-50 border border-sky-200 p-4 text-center shadow-lg"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="text-4xl mb-1">{badge.icone}</div>
            <div className="text-sm font-bold text-slate-800">{badge.nom}</div>
            <div className="text-[10px] text-slate-400 mt-0.5">{badge.description}</div>
          </div>
        ))}

        {locked.map((badge) => (
          <div
            key={badge.id}
            className="rounded-2xl bg-slate-50 border border-slate-100 p-4 text-center opacity-60"
          >
            <div className="text-4xl mb-1 flex justify-center"><Lock className="h-8 w-8 text-slate-300" /></div>
            <div className="text-sm font-bold text-slate-500">{badge.nom}</div>
            <div className="text-[10px] text-slate-400 mt-0.5">{badge.description}</div>
          </div>
        ))}
      </div>

      {unlocked.length === 0 && (
        <div className="text-center py-8">
          <div className="text-5xl mb-3">🎮</div>
          <p className="font-bold text-slate-600">Aucun badge débloqué</p>
          <p className="text-sm text-slate-400 mt-1">Joue et gagne des étoiles pour débloquer des badges !</p>
          <Link href="/" className="mt-3 inline-block"><Button size="sm">Voir les jeux</Button></Link>
        </div>
      )}
    </div>
  )
}
