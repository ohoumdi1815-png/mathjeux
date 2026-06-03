'use client'

import { Suspense, useState } from 'react'
import { useSearchParams, useParams } from 'next/navigation'
import { schoolLevels, games } from '@/lib/levels'
import { getLessons } from '@/lib/curriculum'
import { SpeedMathGame } from '@/components/games/speed-math'
import { QuizGame } from '@/components/games/quiz-game'
import { TrueFalseGame } from '@/components/games/true-false'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, BookOpen, Gamepad2 } from 'lucide-react'

function GameContent() {
  const params = useParams<{ id: string }>()
  const searchParams = useSearchParams()
  const gameId = params.id
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get('level') || 'cm2')
  const [selectedLesson, setSelectedLesson] = useState(searchParams.get('lesson') || '')

  const game = games.find((g) => g.id === gameId)
  const level = schoolLevels.find((l) => l.id === selectedLevel) || schoolLevels[0]
  const lessons = getLessons()
  const chosenLesson = selectedLesson ? getLessons().find((l) => l.id === selectedLesson) : null

  if (!game) return (
    <div className="text-center py-20 animate-fadeIn">
      <p className="text-6xl mb-4">🤷</p>
      <p className="text-xl font-bold text-slate-600">Jeu introuvable</p>
      <Link href="/" className="mt-4 inline-block"><Button>Retour à l&apos;accueil</Button></Link>
    </div>
  )

  // Step 1: Choose level
  if (!selectedLevel) {
    return (
      <div className="space-y-6 py-6 animate-fadeIn">
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-sky-500">
          <ArrowLeft className="h-4 w-4" /> Retour
        </Link>
        <div className="text-center">
          <div className="text-7xl mb-3">{game.emoji}</div>
          <h1 className="text-3xl font-black text-slate-800">{game.name}</h1>
          <p className="text-slate-500 mt-1">{game.desc}</p>
        </div>
        <p className="text-center text-sm font-medium text-slate-600 mt-6">Choisis ton niveau :</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-xl mx-auto">
          {schoolLevels.map((l) => (
            <button key={l.id} onClick={() => setSelectedLevel(l.id)}
              className="group text-center"
            >
              <div className={`rounded-2xl bg-gradient-to-b ${l.color} p-3 text-white shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl active:scale-95`}>
                <div className="text-3xl">{l.emoji}</div>
                <div className="font-bold text-sm mt-1">{l.name}</div>
                <div className="text-[10px] text-white/80">{l.label}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Step 2: Choose lesson
  if (!selectedLesson) {
    return (
      <div className="space-y-6 py-6 animate-fadeIn">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <button onClick={() => setSelectedLevel('')} className="shrink-0">
            <Button variant="ghost" size="sm"><ArrowLeft className="h-4 w-4" /></Button>
          </button>
          {schoolLevels.map((l) => (
            <span key={l.id}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-sm font-bold transition-all ${
                l.id === selectedLevel
                  ? `bg-gradient-to-r ${l.color} text-white shadow-lg`
                  : 'bg-white text-slate-400 border border-slate-200'
              }`}
            >{l.emoji} {l.name}</span>
          ))}
        </div>

        <div className="text-center">
          <BookOpen className="h-10 w-10 mx-auto text-sky-400" />
          <h2 className="text-xl font-black text-slate-800 mt-2">Choisis une leçon à réviser</h2>
          <p className="text-sm text-slate-500 mt-1">
            Les problèmes seront basés sur la leçon que tu choisis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
          {lessons.map((lesson, i) => (
            <button key={lesson.id} onClick={() => setSelectedLesson(lesson.id)}
              className={`animate-slideUp card-hover rounded-2xl bg-gradient-to-br ${lesson.color} p-4 text-white shadow-lg text-left flex items-center gap-3`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="text-3xl shrink-0">{lesson.emoji}</div>
              <div>
                <div className="font-bold text-sm">{lesson.title}</div>
                <div className="text-[10px] text-white/80 mt-0.5 line-clamp-1">{lesson.summary}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Step 3: Play!
  return (
    <div className="space-y-4 animate-fadeIn max-w-2xl mx-auto">
      {/* Navigation bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button onClick={() => { setSelectedLesson('') }} className="shrink-0">
          <Button variant="ghost" size="sm"><ArrowLeft className="h-4 w-4" /></Button>
        </button>
        {schoolLevels.map((l) => (
          <button key={l.id} onClick={() => { setSelectedLevel(l.id); setSelectedLesson('') }}
            className={`shrink-0 rounded-xl px-3 py-1.5 text-sm font-bold transition-all ${
              l.id === selectedLevel
                ? `bg-gradient-to-r ${l.color} text-white shadow-lg scale-105`
                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
            }`}
          >{l.emoji} {l.name}</button>
        ))}
      </div>

      {/* Current lesson badge */}
      {chosenLesson && (
        <div className={`rounded-2xl bg-gradient-to-br ${chosenLesson.color} p-3 text-white shadow-lg flex items-center gap-3`}>
          <div className="text-2xl">{chosenLesson.emoji}</div>
          <div>
            <div className="text-xs text-white/70">Leçon en cours</div>
            <div className="font-bold text-sm">{chosenLesson.title}</div>
          </div>
          <Link href={`/lecons/${chosenLesson.id}`} className="ml-auto text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-all shrink-0">
            📖 Réviser
          </Link>
        </div>
      )}

      {gameId === 'speed-math' && <SpeedMathGame level={level} lessonId={selectedLesson} />}
      {gameId === 'quiz' && <QuizGame level={level} lessonId={selectedLesson} />}
      {gameId === 'true-false' && selectedLesson && <TrueFalseGame level={level} lessonId={selectedLesson} />}
    </div>
  )
}

export default function GamePage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-20 text-5xl animate-bounce">🎮</div>}>
      <GameContent />
    </Suspense>
  )
}
