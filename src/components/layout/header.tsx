'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useGameStore } from '@/stores/game-store'
import { Star, BookOpen, Gamepad2, BarChart3, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const pathname = usePathname()
  const { getTotalStats } = useGameStore()
  const { totalStars } = getTotalStats()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '/', label: 'Accueil', icon: '🏠' },
    { href: '/lecons', label: 'Leçons', icon: '📖' },
    { href: '/badges', label: 'Badges', icon: '🏆' },
    { href: '/progress', label: 'Progrès', icon: '📊' },
  ]

  return (
    <header className="sticky top-0 z-50 glass border-b border-white/30">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-black text-lg hover:scale-105 transition-transform">
          <span className="text-xl animate-wiggle">🧮</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-pink-400">MathJeux</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
            return (
              <Link key={link.href} href={link.href}
                className={`px-3 py-1.5 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-400 to-pink-400 text-white shadow-md'
                    : 'text-slate-500 hover:bg-sky-50 hover:text-sky-600'
                }`}
              >
                {link.icon} {link.label}
              </Link>
            )
          })}
          <Link href="/progress"
            className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 text-sm font-bold text-amber-600 border border-amber-200 ml-2 hover:bg-amber-100 transition-all"
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{totalStars}</span>
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <Link href="/progress"
            className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-600 border border-amber-200"
          >
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span>{totalStars}</span>
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl p-2 text-slate-500 hover:bg-sky-50 transition-all"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-white/30 animate-fadeIn">
          <div className="px-4 py-3 flex flex-col gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
              return (
                <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-400 to-pink-400 text-white'
                      : 'text-slate-500 hover:bg-sky-50'
                  }`}
                >
                  {link.icon} {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
