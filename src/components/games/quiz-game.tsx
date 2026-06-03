'use client'

import { useState, useCallback } from 'react'
import { Card } from '@/components/ui/card'
import { Stars, ProgressBar } from '@/components/ui/game'
import { Button } from '@/components/ui/button'
import { useGameStore } from '@/stores/game-store'
import { generateProblem, getStars } from '@/lib/levels'
import { getLessonById } from '@/lib/curriculum'
import type { LevelConfig } from '@/lib/types'
import { Trophy, RotateCcw, Home, Check, X, BookOpen, Heart, Zap, Sparkles, Share2 } from 'lucide-react'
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

export function QuizGame({ level, lessonId }: { level: LevelConfig; lessonId?: string }) {
  const { saveResult, trackAnswer } = useGameStore()
  const lesson = lessonId ? getLessonById(lessonId) : null
  const [problem, setProblem] = useState(() => generateProblem(level, 'arithmetic', lessonId))
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)
  const [streak, setStreak] = useState(0)
  const [lives, setLives] = useState(3)
  const [showExplanation, setShowExplanation] = useState(false)
  const total = level.totalProblems

  const generateChoices = useCallback((p: typeof problem) => {
    const correct = Math.round(p.answer * 100) / 100
    const choices = new Set<number>([correct])
    const offsetMax = Math.max(3, Math.ceil(Math.abs(correct) / 3))
    let attempts = 0
    while (choices.size < 4 && attempts < 50) {
      attempts++
      const offset = Math.floor(Math.random() * (offsetMax * 2 + 1)) - offsetMax
      if (offset === 0) continue
      const candidate = Math.round((correct + offset) * 100) / 100
      if (candidate >= 0) choices.add(candidate)
    }
    while (choices.size < 4) choices.add(choices.size * 10 + index)
    return Array.from(choices).sort(() => Math.random() - 0.5)
  }, [index])

  const [choices, setChoices] = useState(() => generateChoices(problem))

  const nextProblem = useCallback(() => {
    const next = index + 1
    if (next >= total || lives <= 0) {
      setFinished(true)
      const finalScore = score
      saveResult('quiz', level.id, finalScore, total, 0, streak)
      if (getStars(finalScore, total) === 3) playVictory()
    } else {
      setIndex(next)
      const p = generateProblem(level, 'arithmetic', lessonId)
      setProblem(p)
      setChoices(generateChoices(p))
      setSelected(null)
      setFeedback(null)
      setShowExplanation(false)
    }
  }, [index, total, score, lives, level, saveResult, streak, lessonId, generateChoices])

  const handleAnswer = (choice: number) => {
    if (selected !== null) return
    setSelected(choice)
    const correct = choice === problem.answer
    setFeedback(correct ? 'correct' : 'wrong')
    if (correct) {
      setScore((s) => s + 1)
      setStreak((s) => s + 1)
      playCorrect()
      trackAnswer('quiz', level.id, true)
      setTimeout(() => nextProblem(), 600)
    } else {
      setStreak(0)
      setLives((l) => l - 1)
      playWrong()
      trackAnswer('quiz', level.id, false)
      setShowExplanation(true)
      setTimeout(() => {
        setShowExplanation(false)
        nextProblem()
      }, 2000)
    }
  }

  const combo = streak >= 6 ? 'x3' : streak >= 3 ? 'x2' : ''

  if (!started) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 animate-fadeIn">
        <div className="text-7xl animate-bounce">🎯</div>
        <h2 className="text-2xl font-black text-slate-800">Quiz Maths</h2>
        {lesson && (
          <div className={`rounded-xl bg-gradient-to-r ${lesson.color} px-4 py-1.5 text-white text-sm font-bold shadow-md`}>
            {lesson.emoji} {lesson.title}
          </div>
        )}
        <p className="text-slate-500 text-center text-sm max-w-xs">
          {total} questions · 3 ❤️ vies · combo multiplicateur !
        </p>
        <Button size="lg" onClick={() => setStarted(true)} className="mt-2">🚀 C&apos;est parti !</Button>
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
          {lives <= 0 ? 'Plus de vies ! 💔' : stars === 3 ? 'Parfait ! 🏆' : score >= 5 ? 'Bien joué ! 👍' : 'Continue ! 💪'}
        </h2>
        <Stars count={stars} size="lg" />
        <Card className="text-center !p-4">
          <p className="text-xl font-bold text-slate-700">{score} / {total}</p>
          <p className="text-sm text-slate-400">bonnes réponses</p>
        </Card>
        <div className="flex gap-3">
          <Button size="md" onClick={() => { setStarted(false); setFinished(false); setScore(0); setIndex(0); setStreak(0); setLives(3) }}>
            <RotateCcw className="mr-1.5 h-4 w-4" /> Rejouer
          </Button>
          <Link href={lesson ? `/lecons/${lesson.id}` : '/games/quiz'}>
            <Button variant="outline" size="md">
              {lesson ? <><BookOpen className="mr-1.5 h-4 w-4" /> {lesson.emoji} Leçon</> : <><Home className="mr-1.5 h-4 w-4" /> Niveaux</>}
            </Button>
          </Link>
        </div>
        <Button variant="outline" size="sm" onClick={() => shareWhatsApp(score, total, 'Quiz Maths', lesson?.title)}
          className="text-green-600 border-green-300 hover:bg-green-50">
          <Share2 className="mr-1.5 h-3.5 w-3.5" /> Partager 🎉
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 py-4 animate-fadeIn max-w-md mx-auto">
      {/* Top bar: lives + combo + progress */}
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5">
          {[1, 2, 3].map((h) => (
            <Heart key={h} className={`h-5 w-5 transition-all ${h <= lives ? 'text-pink-400 fill-pink-400' : 'text-slate-200 fill-slate-200'}`} />
          ))}
        </div>
        <div className="text-xs font-bold text-slate-400">Q{index + 1}/{total}</div>
        {combo && (
          <div className="animate-pop">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-600 px-2.5 py-0.5 text-xs font-bold border border-amber-200">
              <Zap className="h-3 w-3 fill-amber-400" /> x{combo === 'x3' ? '3' : '2'}
            </span>
          </div>
        )}
      </div>

      <ProgressBar current={index} total={total} />

      {problem?.concept && (
        <div className="text-center">
          <span className="inline-block rounded-full bg-sky-50 text-sky-600 text-[10px] font-bold px-2.5 py-0.5 border border-sky-100">
            {problem.concept}
          </span>
        </div>
      )}

      {/* Streak fire */}
      {streak >= 2 && (
        <div className="text-center animate-pop">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-600 px-3 py-1 text-xs font-bold border border-amber-200">
            <Zap className="h-3.5 w-3.5 fill-amber-400" /> {streak} en série !
          </span>
        </div>
      )}

      <Card className={`text-center !p-6 transition-all duration-300 ${
        feedback === 'correct' ? '!border-sky-300 !shadow-sky-200 scale-105' :
        feedback === 'wrong' ? '!border-pink-300 !shadow-pink-200' : ''
      }`}>
        <p className="text-xs text-slate-400 mb-1">{problem.question || ''}</p>
        <p className="text-4xl md:text-5xl font-black text-slate-800 my-4 tracking-wider">{problem.display}</p>
        {!problem.question && <p className="text-lg text-slate-400">= ?</p>}

        {/* Wrong answer mini-lesson */}
        {showExplanation && (
          <div className="mt-3 animate-fadeIn rounded-xl bg-pink-50 border border-pink-200 p-3">
            <p className="text-xs font-bold text-pink-600">💡 La bonne réponse était <strong>{problem.answer}</strong></p>
            <p className="text-[10px] text-pink-500 mt-0.5">Relis la leçon pour comprendre !</p>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
        {choices.map((choice, i) => {
          const isCorrect = choice === problem.answer
          const isSelected = selected === choice
          let bg = 'bg-white border-sky-200 hover:border-sky-300 hover:bg-sky-50'
          if (selected !== null) {
            if (isCorrect) bg = 'bg-sky-50 border-sky-400 text-sky-700 ring-2 ring-sky-200'
            else if (isSelected) bg = 'bg-pink-50 border-pink-400 text-pink-700 ring-2 ring-pink-200'
          }
          return (
            <button key={i} onClick={() => handleAnswer(choice)}
              className={`rounded-2xl border-2 p-3 md:p-4 text-xl md:text-2xl font-bold text-slate-800 transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm ${bg}`}
            >
              <div className="flex items-center justify-center gap-1.5">
                {choice}
                {selected !== null && isCorrect && <Check className="h-4 w-4 text-sky-500" />}
                {selected !== null && isSelected && !isCorrect && <X className="h-4 w-4 text-pink-500" />}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
