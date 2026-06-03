'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card } from '@/components/ui/card'
import { Stars, ProgressBar } from '@/components/ui/game'
import { Button } from '@/components/ui/button'
import { useGameStore } from '@/stores/game-store'
import { getStars } from '@/lib/levels'
import { generateTrueFalse, getLessonById } from '@/lib/curriculum'
import type { LevelConfig } from '@/lib/types'
import { Trophy, RotateCcw, Home, BookOpen, Zap, Share2 } from 'lucide-react'
import Link from 'next/link'
import { playCorrect, playWrong, playVictory } from '@/lib/sound'
import { Confetti } from '@/components/ui/confetti'
import { Mascot } from '@/components/ui/mascot'

function shareWhatsApp(score: number, total: number, gameName: string, lessonName?: string) {
  const msg = encodeURIComponent(
    `🎮 MathJeux - ${gameName}\n📖 ${lessonName || 'Tous niveaux'}\n⭐ ${getStars(score, total)}/3 étoiles\n📊 ${score}/${total}\nJ'ai progressé en maths ! 🚀`
  )
  window.open(`https://wa.me/?text=${msg}`, '_blank')
}

export function TrueFalseGame({ level, lessonId }: { level: LevelConfig; lessonId: string }) {
  const { saveResult, trackAnswer } = useGameStore()
  const lesson = getLessonById(lessonId)
  const total = 10

  const [problem, setProblem] = useState(() => generateTrueFalse(lessonId))
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)
  const [timeLeft, setTimeLeft] = useState(5)
  const [streak, setStreak] = useState(0)
  const [answered, setAnswered] = useState(false)

  useEffect(() => {
    if (!started || finished || answered) return
    const t = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(t); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [started, finished, answered])

  // Timeout → wrong
  useEffect(() => {
    if (started && !finished && !answered && timeLeft === 0) {
      setFeedback('wrong')
      setAnswered(true)
      playWrong()
      trackAnswer('true-false', level.id, false)
      setStreak(0)
      setTimeout(() => nextProblem(), 600)
    }
  }, [timeLeft])

  const nextProblem = useCallback(() => {
    const next = index + 1
    if (next >= total) {
      setFinished(true)
      saveResult('true-false', level.id, score, total, 0, streak)
      if (getStars(score, total) === 3) playVictory()
    } else {
      setIndex(next)
      setProblem(generateTrueFalse(lessonId))
      setFeedback(null)
      setTimeLeft(5)
      setAnswered(false)
    }
  }, [index, total, score, level, saveResult, streak, lessonId])

  const handleAnswer = (vrai: boolean) => {
    if (answered) return
    setAnswered(true)
    const correct = (vrai ? 1 : 0) === problem?.answer
    if (correct) {
      setScore((s) => s + 1)
      setStreak((s) => s + 1)
      setFeedback('correct')
      playCorrect()
      trackAnswer('true-false', level.id, true)
    } else {
      setStreak(0)
      setFeedback('wrong')
      playWrong()
      trackAnswer('true-false', level.id, false)
    }
    setTimeout(() => nextProblem(), 600)
  }

  const reset = () => {
    setStarted(false)
    setFinished(false)
    setScore(0)
    setIndex(0)
    setStreak(0)
    setFeedback(null)
    setTimeLeft(5)
    setAnswered(false)
    setProblem(generateTrueFalse(lessonId))
  }

  if (!started) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 animate-fadeIn">
        <div className="text-7xl animate-bounce">✅</div>
        <h2 className="text-2xl font-black text-slate-800">Vrai ou Faux</h2>
        {lesson && (
          <div className={`rounded-xl bg-gradient-to-r ${lesson.color} px-4 py-1.5 text-white text-sm font-bold shadow-md`}>
            {lesson.emoji} {lesson.title}
          </div>
        )}
        <p className="text-slate-500 text-center text-sm max-w-xs">
          {total} questions rapides — réponds Vrai ✅ ou Faux ❌ en 5 secondes !
        </p>
        <Button size="lg" onClick={() => setStarted(true)} className="mt-2">
          🚀 C&apos;est parti !
        </Button>
      </div>
    )
  }

  if (finished) {
    const stars = getStars(score, total)
    return (
      <div className="flex flex-col items-center gap-4 py-8 animate-fadeIn">
        {stars === 3 && <Confetti />}
        <Mascot mood={stars === 3 ? 'star' : stars >= 2 ? 'correct' : 'wrong'} size={64} />
        <Trophy className={`h-16 w-16 ${stars === 3 ? 'text-yellow-400 animate-bounce' : 'text-amber-400'}`} />
        <h2 className="text-2xl font-black text-slate-800">
          {stars === 3 ? 'Imparable ! 🏆' : score >= 6 ? 'Bien joué ! 👍' : 'Continue ! 💪'}
        </h2>
        <Stars count={stars} size="lg" />
        <Card className="text-center !p-4">
          <p className="text-xl font-bold text-slate-700">{score} / {total}</p>
          <p className="text-sm text-slate-400">bonnes réponses</p>
        </Card>
        <div className="flex gap-3">
          <Button size="md" onClick={reset}>
            <RotateCcw className="mr-1.5 h-4 w-4" /> Rejouer
          </Button>
          <Link href={lesson ? `/lecons/${lesson.id}` : '/games/true-false'}>
            <Button variant="outline" size="md">
              {lesson ? <><BookOpen className="mr-1.5 h-4 w-4" /> {lesson.emoji} Leçon</> : <><Home className="mr-1.5 h-4 w-4" /> Niveaux</>}
            </Button>
          </Link>
        </div>
        <Button variant="outline" size="sm" onClick={() => shareWhatsApp(score, total, 'Vrai ou Faux', lesson?.title)}
          className="text-green-600 border-green-300 hover:bg-green-50">
          <Share2 className="mr-1.5 h-3.5 w-3.5" /> Partager 🎉
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 py-4 animate-fadeIn max-w-md mx-auto">
      {/* Timer bar */}
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-1000 ${
          timeLeft > 3 ? 'bg-sky-400' : timeLeft > 1 ? 'bg-amber-400' : 'bg-red-400'
        }`} style={{ width: `${(timeLeft / 5) * 100}%` }} />
      </div>

      <ProgressBar current={index} total={total} />

      {problem?.concept && (
        <div className="text-center">
          <span className="inline-block rounded-full bg-sky-50 text-sky-600 text-[10px] font-bold px-2.5 py-0.5 border border-sky-100">
            {problem.concept}
          </span>
        </div>
      )}

      {/* Streak */}
      {streak >= 2 && (
        <div className="text-center animate-pop">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-600 px-3 py-1 text-xs font-bold border border-amber-200">
            <Zap className="h-3.5 w-3.5 fill-amber-400" /> {streak} en série !
          </span>
        </div>
      )}

      <Card className={`text-center !p-6 transition-all duration-300 ${
        feedback === 'correct' ? '!border-sky-300 !shadow-sky-200 scale-105' :
        feedback === 'wrong' ? '!border-pink-300 !shadow-pink-200 scale-95' : ''
      }`}>
        <p className="text-xs text-slate-400 mb-2">Question {index + 1} / {total}</p>
        <p className="text-lg md:text-xl font-bold text-slate-700 mb-4">{problem?.display}</p>

        <div className="flex gap-4 justify-center">
          <button onClick={() => handleAnswer(true)} disabled={answered}
            className={`rounded-2xl border-2 p-4 md:p-6 text-2xl font-black transition-all duration-200 shadow-lg min-w-[120px] ${
              answered
                ? (problem?.answer === 1 ? 'bg-sky-50 border-sky-400 text-sky-600' : 'bg-slate-50 border-slate-200 text-slate-300')
                : 'bg-white border-sky-200 text-sky-500 hover:bg-sky-50 hover:border-sky-400 hover:scale-105 active:scale-95'
            }`}
          >
            ✅ VRAI
          </button>
          <button onClick={() => handleAnswer(false)} disabled={answered}
            className={`rounded-2xl border-2 p-4 md:p-6 text-2xl font-black transition-all duration-200 shadow-lg min-w-[120px] ${
              answered
                ? (problem?.answer === 0 ? 'bg-sky-50 border-sky-400 text-sky-600' : 'bg-slate-50 border-slate-200 text-slate-300')
                : 'bg-white border-pink-200 text-pink-500 hover:bg-pink-50 hover:border-pink-400 hover:scale-105 active:scale-95'
            }`}
          >
            ❌ FAUX
          </button>
        </div>
      </Card>
    </div>
  )
}
