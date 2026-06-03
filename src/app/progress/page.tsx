'use client'

import Link from 'next/link'
import { useGameStore } from '@/stores/game-store'
import { schoolLevels, games } from '@/lib/levels'
import { badges } from '@/lib/badges'
import { Card } from '@/components/ui/card'
import { Stars } from '@/components/ui/game'
import { Button } from '@/components/ui/button'
import { ActivityChart } from '@/components/ui/activity-chart'
import { ArrowLeft, Trophy, Lock, Medal } from 'lucide-react'

export default function ProgressPage() {
  const { progress, getTotalStats, getBadgeProgress, sessionHistory } = useGameStore()
  const stats = getTotalStats()
  const badgeStats = getBadgeProgress()

  const totalStars = stats.totalStars
  const completed = Object.values(progress).filter((l) =>
    Object.values(l).some((p) => p.completed)
  ).length

  const accuracy = stats.totalAnswered > 0
    ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
    : 0

  const unlockedBadges = badges.filter((b) => b.condition(badgeStats))
  const recentHistory = sessionHistory.slice(-50)

  return (
    <div className="space-y-6 animate-fadeIn">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-sky-500">
        <ArrowLeft className="h-4 w-4" /> Retour
      </Link>

      <div className="text-center">
        <h1 className="text-2xl font-black text-slate-800">📊 Ma Progression</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-lg mx-auto">
        <Card className="text-center !p-4">
          <Trophy className="mx-auto h-6 w-6 text-amber-400" />
          <p className="mt-1 text-2xl font-black text-slate-800">{totalStars}</p>
          <p className="text-xs text-slate-500">⭐ Étoiles</p>
        </Card>
        <Card className="text-center !p-4">
          <p className="text-2xl font-black text-slate-800">{completed}</p>
          <p className="text-xs text-slate-500">🎮 Niveaux</p>
        </Card>
        <Card className="text-center !p-4">
          <p className="text-2xl font-black text-slate-800">{accuracy}%</p>
          <p className="text-xs text-slate-500">🎯 Précision</p>
        </Card>
        <Card className="text-center !p-4">
          <p className="text-2xl font-black text-slate-800">{stats.totalAnswered}</p>
          <p className="text-xs text-slate-500">🔢 Problèmes</p>
        </Card>
      </div>

      {/* Badges */}
      <Card className="!p-4">
        <Link href="/badges" className="flex items-center justify-between mb-2 hover:opacity-70 transition-opacity">
          <div className="flex items-center gap-2">
            <Medal className="h-5 w-5 text-amber-400" />
            <h2 className="font-bold text-slate-800 text-sm">Badges</h2>
          </div>
          <span className="text-xs text-sky-500 font-bold">Voir tout →</span>
        </Link>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {badges.slice(0, 5).map((badge) => {
            const isUnlocked = badge.condition(badgeStats)
            return (
              <div key={badge.id}
                className={`shrink-0 rounded-2xl p-3 text-center ${isUnlocked ? 'bg-gradient-to-br from-sky-50 to-pink-50 border border-sky-200' : 'bg-slate-50 border border-slate-100 opacity-50'}`}
              >
                <div className="text-2xl">{isUnlocked ? badge.icone : <Lock className="h-6 w-6 mx-auto text-slate-300" />}</div>
                <div className="text-[10px] font-bold text-slate-600 mt-0.5">{badge.nom}</div>
              </div>
            )
          })}
          {badges.length > 5 && (
            <div className="shrink-0 flex items-center text-xs text-slate-400 font-bold px-2">
              +{badges.length - 5}
            </div>
          )}
        </div>
      </Card>

      {/* Activity chart */}
      {recentHistory.length > 0 && (
        <Card className="!p-4">
          <h2 className="font-bold text-slate-800 text-sm mb-2">📈 Activité récente</h2>
          <ActivityChart history={recentHistory} />
        </Card>
      )}

      {games.map((game) => {
        const gp = progress[game.id]
        return (
          <Card key={game.id} className="!p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">{game.emoji}</span>
              <h2 className="font-bold text-slate-800">{game.name}</h2>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {schoolLevels.map((level) => {
                const lp = gp?.[level.id]
                return (
                  <div key={level.id} className={`rounded-xl p-2 text-center text-xs ${lp?.completed ? 'bg-sky-50 border border-sky-200' : 'bg-slate-50 border border-slate-100'}`}>
                    <p className={`font-bold ${lp?.completed ? 'text-sky-600' : 'text-slate-400'}`}>{level.name}</p>
                    {lp?.completed ? (
                      <>
                        <Stars count={lp.bestStars} size="sm" />
                        <p className="text-[10px] text-slate-400 mt-0.5">{lp.bestScore}/{lp.totalAnswered}</p>
                        <p className="text-[10px] text-sky-400">{lp.attempts}× joué</p>
                        {lp.bestStreak > 1 && (
                          <p className="text-[10px] text-amber-500">🔥 {lp.bestStreak}</p>
                        )}
                      </>
                    ) : (
                      <p className="text-[10px] text-slate-300">—</p>
                    )}
                  </div>
                )
              })}
            </div>
          </Card>
        )
      })}

      {totalStars === 0 && (
        <Card className="text-center !p-8">
          <p className="text-5xl mb-3">🎮</p>
          <p className="font-bold text-slate-600">Aucune progression</p>
          <p className="text-sm text-slate-400 mt-1">Joue à un jeu pour commencer !</p>
          <Link href="/" className="mt-3 inline-block"><Button size="sm">Voir les jeux</Button></Link>
        </Card>
      )}
    </div>
  )
}
