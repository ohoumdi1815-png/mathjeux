'use client'

import Link from 'next/link'
import { getLessons } from '@/lib/curriculum'
import { Card } from '@/components/ui/card'
import { BookOpen, ArrowRight } from 'lucide-react'

export default function LeconsPage() {
  const lessons = getLessons()

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Hero */}
      <div className="text-center py-6">
        <div className="text-6xl mb-3 animate-float">📖</div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-800">
          Leçons <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-pink-400">6ème Année</span>
        </h1>
        <p className="text-slate-500 mt-2 text-sm md:text-base max-w-md mx-auto">
          Résumés, formules et exemples pour réviser tout le programme de mathématiques 🇲🇦
        </p>
      </div>

      {/* Lessons grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {lessons.map((lesson, i) => (
          <Link key={lesson.id} href={`/lecons/${lesson.id}`}
            className="animate-slideUp"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <Card hover className="h-full !p-5">
              <div className="flex items-start gap-4">
                <div className={`rounded-2xl bg-gradient-to-br ${lesson.color} p-3 text-2xl shadow-lg shrink-0`}>
                  {lesson.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-bold text-slate-800">{lesson.title}</h2>
                    <span className="text-[10px] font-bold text-white bg-slate-400 px-1.5 py-0.5 rounded-full">{lesson.grade}</span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">{lesson.summary}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-sky-500 font-medium">{lesson.concepts.length} concepts</span>
                    <span className="text-xs text-slate-300">·</span>
                    <span className="text-xs text-pink-500 font-medium">{lesson.examples.length} exemples</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-300 mt-1 shrink-0" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
