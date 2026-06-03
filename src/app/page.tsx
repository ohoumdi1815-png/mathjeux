'use client'

import Link from 'next/link'
import { useGameStore } from '@/stores/game-store'
import { games } from '@/lib/levels'
import { getLessons } from '@/lib/curriculum'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, TrendingUp, BookOpen, Gamepad2, Sparkles, ArrowRight, Brain, Zap, Target } from 'lucide-react'

const gameIcons: Record<string, React.ReactNode> = {
  'speed-math': <Zap className="h-6 w-6" />,
  'quiz': <Brain className="h-6 w-6" />,
}

export default function HomePage() {
  const { progress, getTotalStats } = useGameStore()
  const stats = getTotalStats()
  const lessons = getLessons()
  const accuracy = stats.totalAnswered > 0
    ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
    : 0

  return (
    <div className="space-y-8 pb-12">
      {/* ===== HERO SECTION ===== */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-400 via-sky-300 to-pink-300 p-6 md:p-10 text-white shadow-2xl">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 left-5 text-6xl animate-float">➕</div>
          <div className="absolute top-10 right-10 text-5xl animate-float" style={{ animationDelay: '0.5s' }}>➖</div>
          <div className="absolute bottom-5 left-1/3 text-4xl animate-float" style={{ animationDelay: '1s' }}>✖️</div>
          <div className="absolute bottom-10 right-1/4 text-5xl animate-float" style={{ animationDelay: '1.5s' }}>➗</div>
          <div className="absolute top-1/2 left-10 text-3xl animate-float" style={{ animationDelay: '2s' }}>=</div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-5xl animate-bounce">🧮</span>
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs font-bold backdrop-blur-sm">
              6ème Année Primaire 🇲🇦
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black mt-2 leading-tight">
            Math<span className="text-yellow-200">Jeux</span>
          </h1>
          <p className="text-white/90 mt-2 text-sm md:text-lg max-w-lg">
            Apprends les mathématiques en jouant ! Cours, exercices et jeux basés sur le programme marocain.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link href="/lecons">
              <Button className="bg-white text-sky-600 hover:bg-sky-50 shadow-xl shadow-black/10 !rounded-2xl font-bold">
                <BookOpen className="h-4 w-4 mr-1.5" /> Voir les leçons
              </Button>
            </Link>
            <Link href="/games/speed-math?level=cm2">
              <Button className="bg-white/20 text-white border border-white/30 hover:bg-white/30 backdrop-blur-sm !rounded-2xl font-bold">
                <Gamepad2 className="h-4 w-4 mr-1.5" /> Jouer maintenant
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* ===== STATS ROW ===== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { value: stats.totalStars, label: '⭐ Étoiles', color: 'from-amber-400 to-yellow-400' },
          { value: `${accuracy}%`, label: '🎯 Précision', color: 'from-sky-400 to-blue-400' },
          { value: stats.totalAnswered, label: '🔢 Problèmes', color: 'from-pink-400 to-rose-400' },
          { value: stats.gamesPlayed > 0 ? `${stats.gamesPlayed}/3` : '0/3', label: '🎮 Jeux', color: 'from-green-400 to-emerald-400' },
        ].map((stat, i) => (
          <div key={i}
            className={`rounded-2xl bg-gradient-to-br ${stat.color} p-3 md:p-4 text-white shadow-lg animate-scaleIn`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <p className="text-xl md:text-3xl font-black">{stat.value}</p>
            <p className="text-xs text-white/80 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* ===== QUICK ACCESS: LEÇONS ===== */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-sky-500" /> Leçons du programme
          </h2>
          <Link href="/lecons" className="text-sm text-sky-500 hover:text-sky-600 font-medium flex items-center gap-0.5">
            Voir tout <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
          {lessons.slice(0, 5).map((lesson, i) => (
            <Link key={lesson.id} href={`/lecons/${lesson.id}`}
              className={`animate-fadeIn card-hover rounded-2xl bg-gradient-to-br ${lesson.color} p-3 md:p-4 text-white shadow-lg`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="text-2xl mb-1">{lesson.emoji}</div>
              <div className="font-bold text-xs md:text-sm leading-tight">{lesson.title}</div>
              <div className="text-[10px] text-white/70 mt-1">{lesson.concepts.length} notions</div>
            </Link>
          ))}
        </div>
      </div>

      {/* ===== GAMES ===== */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-pink-500" /> Jeux éducatifs
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {games.map((game, i) => {
            const gp = progress[game.id]
            const gameStars = gp ? Object.values(gp).reduce((s, l) => s + l.bestStars, 0) : 0
            const levelsDone = gp ? Object.values(gp).filter((l) => l.completed).length : 0
            return (
              <Link key={game.id} href={`/games/${game.id}?level=cm2`}
                className="animate-slideUp card-hover"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <Card className="h-full !p-5 md:!p-6 text-center">
                  <div className="text-5xl mb-3">{game.emoji}</div>
                  <h3 className="text-lg font-black text-slate-800">{game.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{game.desc}</p>
                  {gameStars > 0 && (
                    <p className="text-xs text-amber-500 mt-1">⭐ {gameStars} étoiles · {levelsDone}/5 niveaux</p>
                  )}
                  <div className="mt-4">
                    <Button size="sm" className="w-full shadow-lg shadow-sky-200">
                      Jouer 🎮
                    </Button>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      {/* ===== FEATURES ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { icon: '📖', title: 'Leçons claires', desc: 'Résumés du programme 6ème année avec exemples et formules', color: 'from-sky-50 to-blue-50 border-sky-200' },
          { icon: '🎮', title: 'Jeux interactifs', desc: 'Apprends en jouant avec des défis adaptés à ton niveau', color: 'from-pink-50 to-rose-50 border-pink-200' },
          { icon: '📊', title: 'Suivi des progrès', desc: 'Gagne des étoiles et suis ta progression dans chaque matière', color: 'from-amber-50 to-yellow-50 border-amber-200' },
        ].map((feature, i) => (
          <div key={i}
            className={`rounded-2xl border bg-gradient-to-br ${feature.color} p-4 animate-slideUp`}
            style={{ animationDelay: `${0.3 + i * 0.1}s` }}
          >
            <div className="text-3xl mb-2">{feature.icon}</div>
            <h3 className="font-bold text-slate-800 text-sm">{feature.title}</h3>
            <p className="text-xs text-slate-500 mt-1">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* ===== CTA ===== */}
      <div className="text-center rounded-3xl bg-gradient-to-r from-sky-400 to-pink-400 p-6 md:p-8 text-white shadow-xl">
        <Sparkles className="h-8 w-8 mx-auto mb-2" />
        <h2 className="text-xl md:text-2xl font-black">Prêt à devenir un champion des maths ? 🏆</h2>
        <p className="text-white/80 text-sm mt-2 max-w-md mx-auto">
          Choisis une leçon pour réviser ou plonge directement dans un jeu !
        </p>
        <div className="flex justify-center gap-3 mt-4 flex-wrap">
          <Link href="/lecons">
            <Button className="bg-white text-sky-600 hover:bg-sky-50 shadow-xl">📖 Voir les leçons</Button>
          </Link>
          <Link href="/games/speed-math?level=cm2">
            <Button className="bg-white/20 border border-white/30 text-white hover:bg-white/30">⚡ Jouer</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
