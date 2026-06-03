'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Stars, Timer, ProgressBar } from '@/components/ui/game'
import { Button } from '@/components/ui/button'
import { useGameStore } from '@/stores/game-store'
import { generateProblem, getStars } from '@/lib/levels'
import { getLessonById } from '@/lib/curriculum'
import type { LevelConfig } from '@/lib/types'
import { Trophy, RotateCcw, Home, BookOpen, Share2 } from 'lucide-react'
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

export function SpeedMathGame({ level, lessonId }: { level: LevelConfig; lessonId?: string }) {
  const { saveResult, trackAnswer } = useGameStore()
  const lesson = lessonId ? getLessonById(lessonId) : null
  const [problem, setProblem] = useState(() => generateProblem(level, 'arithmetic', lessonId))
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [input, setInput] = useState('')
  const [timeLeft, setTimeLeft] = useState(level.timePerProblem * level.totalProblems)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)
  const [streak, setStreak] = useState(0)
  const isSubmitting = useRef(false)
  const finishedRef = useRef(false)

  useEffect(() => {
    if (!started || finished) return
    const t = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(t); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [started, finished])

  useEffect(() => {
    if (started && !finishedRef.current && timeLeft === 0) {
      finishedRef.current = true
      setFinished(true)
      saveResult('speed-math', level.id, score, level.totalProblems, level.timePerProblem * level.totalProblems, streak)
    }
  }, [timeLeft, started, score, level, saveResult, streak])

  const handleSubmit = useCallback(() => {
    if (isSubmitting.current || finishedRef.current) return
    const val = parseFloat(input)
    if (isNaN(val)) return
    isSubmitting.current = true

    const correct = Math.abs(val - problem.answer) < 0.001
    if (correct) {
      setScore((s) => s + 1)
      setStreak((s) => s + 1)
      setFeedback('correct')
      playCorrect()
      trackAnswer('speed-math', level.id, true)
    } else {
      setStreak(0)
      setFeedback('wrong')
      playWrong()
      trackAnswer('speed-math', level.id, false)
    }

    setTimeout(() => {
      setFeedback(null)
      setInput('')
      isSubmitting.current = false
      const next = index + 1
      if (next >= level.totalProblems) {
        finishedRef.current = true
        setFinished(true)
        const finalScore = correct ? score + 1 : score
        saveResult('speed-math', level.id, finalScore, level.totalProblems, level.timePerProblem * level.totalProblems - timeLeft, correct ? streak + 1 : 0)
        if (getStars(finalScore, level.totalProblems) === 3) playVictory()
      } else {
        setIndex(next)
        setProblem(generateProblem(level, 'arithmetic', lessonId))
      }
    }, 500)
  }, [input, problem, index, level, score, timeLeft, saveResult, trackAnswer, streak, lessonId])

  const reset = () => {
    setStarted(false)
    setFinished(false)
    setScore(0)
    setIndex(0)
    setInput('')
    setStreak(0)
    setFeedback(null)
    setTimeLeft(level.timePerProblem * level.totalProblems)
    finishedRef.current = false
    isSubmitting.current = false
    setProblem(generateProblem(level, 'arithmetic', lessonId))
  }

  if (!started) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 animate-fadeIn">
        <div className="text-7xl animate-bounce">⚡</div>
        <h2 className="text-2xl font-black text-slate-800">Course aux Maths</h2>
        {lesson && (
          <div className={`rounded-xl bg-gradient-to-r ${lesson.color} px-4 py-1.5 text-white text-sm font-bold shadow-md`}>
            {lesson.emoji} {lesson.title}
          </div>
        )}
        <p className="text-slate-500 text-center text-sm max-w-xs">
          Résous {level.totalProblems} calculs le plus vite possible !
        </p>
        <Button size="lg" onClick={() => setStarted(true)} className="mt-2">
          🚀 C&apos;est parti !
        </Button>
      </div>
    )
  }

  if (finished) {
    const stars = getStars(score, level.totalProblems)
    return (
      <div className="flex flex-col items-center gap-4 py-8 animate-fadeIn">
        {stars === 3 && <Confetti />}
        <Mascot mood={stars === 3 ? 'star' : stars >= 2 ? 'correct' : 'wrong'} size={64} />
        <Trophy className={`h-16 w-16 ${stars === 3 ? 'text-yellow-400 animate-bounce' : 'text-amber-400'}`} />
        <h2 className="text-2xl font-black text-slate-800">
          {stars === 3 ? 'Parfait ! 🏆' : score >= 5 ? 'Bien joué ! 👍' : 'Continue ! 💪'}
        </h2>
        <Stars count={stars} size="lg" />
        <Card className="text-center !p-4">
          <p className="text-xl font-bold text-slate-700">{score} / {level.totalProblems}</p>
          <p className="text-sm text-slate-400">bonnes réponses</p>
        </Card>
        <div className="flex gap-3">
          <Button size="md" onClick={reset}>
            <RotateCcw className="mr-1.5 h-4 w-4" /> Rejouer
          </Button>
          <Link href={lesson ? `/lecons/${lesson.id}` : '/games/speed-math'}>
            <Button variant="outline" size="md">
              {lesson ? <><BookOpen className="mr-1.5 h-4 w-4" /> {lesson.emoji} Leçon</> : <><Home className="mr-1.5 h-4 w-4" /> Niveaux</>}
            </Button>
          </Link>
        </div>
        <Button variant="outline" size="sm" onClick={() => shareWhatsApp(score, level.totalProblems, 'Course aux Maths', lesson?.title)}
          className="text-green-600 border-green-300 hover:bg-green-50">
          <Share2 className="mr-1.5 h-3.5 w-3.5" /> Partager 🎉
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 py-4 animate-fadeIn max-w-md mx-auto">
      <Timer seconds={timeLeft} total={level.timePerProblem * level.totalProblems} />
      <ProgressBar current={index} total={level.totalProblems} />
      {problem.concept && (
        <div className="text-center">
          <span className="inline-block rounded-full bg-sky-50 text-sky-600 text-[10px] font-bold px-2.5 py-0.5 border border-sky-100">
            {problem.concept}
          </span>
        </div>
      )}
      <div className="flex justify-center py-6">
        <Card className={`text-center !p-6 transition-all duration-300 w-full ${
          feedback === 'correct' ? '!border-sky-300 !shadow-sky-200 scale-105' :
          feedback === 'wrong' ? '!border-pink-300 !shadow-pink-200 scale-95' : ''
        }`}>
          <p className="text-xs text-slate-400 mb-1">
            {index + 1} / {level.totalProblems}
          </p>
          <p className="text-lg text-slate-500 mb-1">{problem.question || ''}</p>
          <p className="text-4xl md:text-5xl font-black text-slate-800 my-4 tracking-wider">
            {problem.question ? problem.display : problem.display}
          </p>
          {!problem.question && <p className="text-lg text-slate-400">= ?</p>}
          <div className="mt-4 flex items-center justify-center gap-2">
            <input autoFocus type="number" value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              disabled={feedback !== null}
              className="w-24 rounded-2xl border-2 border-slate-200 p-3 text-center text-2xl font-bold text-slate-800 outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100 transition-all disabled:opacity-50"
              placeholder="?"
            />
          </div>
          <div className="mt-3">
            <Button onClick={handleSubmit} disabled={!input || feedback !== null} size="sm">Valider ✅</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
