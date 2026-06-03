'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getLessonById, getLessons } from '@/lib/curriculum'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Gamepad2, Lightbulb, BookOpen } from 'lucide-react'

export default function LessonPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const lesson = getLessonById(params.id)

  if (!lesson) {
    return (
      <div className="text-center py-20 animate-fadeIn">
        <p className="text-6xl mb-4">📚</p>
        <p className="text-xl font-bold text-slate-600">Leçon introuvable</p>
        <Link href="/lecons" className="mt-4 inline-block">
          <Button>Toutes les leçons</Button>
        </Link>
      </div>
    )
  }

  const allLessons = getLessons()
  const currentIndex = allLessons.findIndex((l) => l.id === lesson.id)
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-3xl mx-auto">
      {/* Back */}
      <Link href="/lecons" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-sky-500">
        <ArrowLeft className="h-4 w-4" /> Toutes les leçons
      </Link>

      {/* Header */}
      <div className={`rounded-3xl bg-gradient-to-br ${lesson.color} p-6 md:p-8 text-white shadow-xl`}>
        <div className="text-5xl mb-3">{lesson.emoji}</div>
        <h1 className="text-2xl md:text-3xl font-black">{lesson.title}</h1>
        <p className="mt-2 text-white/80 text-sm md:text-base">{lesson.summary}</p>
      </div>

      {/* Concepts */}
      <Card className="!p-5 md:!p-6">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="h-5 w-5 text-amber-400" />
          <h2 className="font-bold text-slate-800">Concepts clés</h2>
        </div>
        <ul className="space-y-2">
          {lesson.concepts.map((c, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600">
              <span className="text-sky-400 mt-0.5 shrink-0">✦</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Examples */}
      <Card className="!p-5 md:!p-6">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-5 w-5 text-sky-500" />
          <h2 className="font-bold text-slate-800">Exemples</h2>
        </div>
        <div className="space-y-4">
          {lesson.examples.map((ex, i) => (
            <div key={i} className="rounded-2xl bg-sky-50/50 border border-sky-100 p-4">
              <p className="font-bold text-slate-800 text-sm mb-2">
                <span className="text-sky-500">Q{i + 1}.</span> {ex.question}
              </p>
              <div className="space-y-0.5 mb-2">
                {ex.steps.map((step, j) => (
                  <p key={j} className="text-xs text-slate-500 pl-4">• {step}</p>
                ))}
              </div>
              <div className="rounded-xl bg-gradient-to-r from-sky-400 to-pink-400 text-white px-3 py-1.5 text-sm font-bold inline-block">
                ✅ {ex.answer}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Formulas */}
      {lesson.formulas && lesson.formulas.length > 0 && (
        <Card className="!p-5 md:!p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">📏</span>
            <h2 className="font-bold text-slate-800">Formules à retenir</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {lesson.formulas.map((f, i) => (
              <div key={i} className="rounded-2xl bg-gradient-to-br from-pink-50 to-sky-50 border border-pink-100 p-4 text-center">
                <p className="text-xs text-slate-500 mb-1">{f.name}</p>
                <p className="text-lg md:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-pink-500">
                  {f.formula}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Related game */}
      {lesson.relatedGame && (
        <Card className="!p-5 md:!p-6 text-center">
          <div className="text-4xl mb-2">🎮</div>
          <h2 className="font-bold text-slate-800">Entraîne-toi avec un jeu !</h2>
          <p className="text-sm text-slate-500 mt-1">
            Mets en pratique ce que tu viens d&apos;apprendre
          </p>
          <Link href={`/games/${lesson.relatedGame}`}>
            <Button className="mt-3">Jouer maintenant 🚀</Button>
          </Link>
        </Card>
      )}

      {/* Prev / Next navigation */}
      <div className="flex justify-between gap-4">
        {prevLesson ? (
          <Link href={`/lecons/${prevLesson.id}`}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-sky-500"
          >
            <ArrowLeft className="h-4 w-4" /> {prevLesson.emoji} {prevLesson.title}
          </Link>
        ) : <div />}
        {nextLesson ? (
          <Link href={`/lecons/${nextLesson.id}`}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-sky-500"
          >
            {nextLesson.emoji} {nextLesson.title} <ArrowLeft className="h-4 w-4 rotate-180" />
          </Link>
        ) : <div />}
      </div>
    </div>
  )
}
