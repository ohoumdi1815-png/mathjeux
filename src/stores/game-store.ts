import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { GameProgress, LevelProgress } from '@/lib/types'

interface GameStatsEntry {
  wins: number
  correct: number
}

interface SessionEntry {
  date: string
  count: number
  gameId: string
}

interface GameStore {
  progress: GameProgress
  currentGame: string | null
  currentLevel: string | null
  gameStats: Record<string, GameStatsEntry>
  sessionHistory: SessionEntry[]
  setCurrentGame: (id: string | null) => void
  setCurrentLevel: (id: string | null) => void
  saveResult: (gameId: string, levelId: string, score: number, total: number, time: number, streak?: number) => void
  trackAnswer: (gameId: string, levelId: string, correct: boolean) => { currentStreak: number; bestStreak: number }
  getLevelProgress: (gameId: string, levelId: string) => LevelProgress
  getTotalStats: () => { totalStars: number; totalCorrect: number; totalAnswered: number; gamesPlayed: number }
  getBadgeProgress: () => { totalStars: number; bestStreak: number; completedLessons: number; speedGamesWon: number; quizWins: number; trueFalseCorrect: number; gamesPlayed: string[]; totalSolved: number; perfectGames: number }
  resetProgress: () => void
}

const emptyProgress = (): LevelProgress => ({
  bestStars: 0, bestScore: 0, bestTime: 0, completed: false, attempts: 0,
  totalCorrect: 0, totalAnswered: 0, currentStreak: 0, bestStreak: 0,
})

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      progress: {},
      currentGame: null,
      currentLevel: null,
      gameStats: {},
      sessionHistory: [],

      setCurrentGame: (id) => set({ currentGame: id }),
      setCurrentLevel: (id) => set({ currentLevel: id }),

      saveResult: (gameId, levelId, score, total, time, streak) => {
        const progress = { ...get().progress }
        if (!progress[gameId]) progress[gameId] = {}
        const prev = progress[gameId][levelId] || emptyProgress()

        const stars = score / total >= 0.9 ? 3 : score / total >= 0.7 ? 2 : score / total >= 0.4 ? 1 : 0

        progress[gameId][levelId] = {
          bestStars: Math.max(prev.bestStars, stars),
          bestScore: Math.max(prev.bestScore, score),
          bestTime: prev.bestTime === 0 ? time : Math.min(prev.bestTime, time),
          completed: true,
          attempts: prev.attempts + 1,
          totalCorrect: prev.totalCorrect + score,
          totalAnswered: prev.totalAnswered + total,
          currentStreak: streak ?? prev.currentStreak,
          bestStreak: streak ? Math.max(prev.bestStreak, streak) : prev.bestStreak,
        }

        const gameStats = { ...get().gameStats }
        if (!gameStats[gameId]) gameStats[gameId] = { wins: 0, correct: 0 }
        gameStats[gameId] = {
          wins: gameStats[gameId].wins + 1,
          correct: gameStats[gameId].correct + score,
        }

        const today = new Date().toISOString().slice(0, 10)
        const sessionHistory = [...get().sessionHistory]
        sessionHistory.push({ date: today, count: score, gameId })

        set({ progress, gameStats, sessionHistory })
      },

      trackAnswer: (gameId, levelId, correct) => {
        const progress = { ...get().progress }
        if (!progress[gameId]) progress[gameId] = {}
        const prev = progress[gameId][levelId] || emptyProgress()
        const newStreak = correct ? prev.currentStreak + 1 : 0
        progress[gameId][levelId] = {
          ...prev,
          totalCorrect: prev.totalCorrect + (correct ? 1 : 0),
          totalAnswered: prev.totalAnswered + 1,
          currentStreak: newStreak,
          bestStreak: Math.max(prev.bestStreak, newStreak),
        }
        set({ progress })
        return { currentStreak: newStreak, bestStreak: progress[gameId][levelId].bestStreak }
      },

      getLevelProgress: (gameId, levelId) => {
        return get().progress[gameId]?.[levelId] || emptyProgress()
      },

      getTotalStats: () => {
        const progress = get().progress
        let totalStars = 0, totalCorrect = 0, totalAnswered = 0
        const gamesPlayed = new Set<string>()
        Object.entries(progress).forEach(([gId, levels]) => {
          Object.values(levels).forEach((lp) => {
            totalStars += lp.bestStars
            totalCorrect += lp.totalCorrect
            totalAnswered += lp.totalAnswered
            if (lp.completed) gamesPlayed.add(gId)
          })
        })
        return { totalStars, totalCorrect, totalAnswered, gamesPlayed: gamesPlayed.size }
      },

      getBadgeProgress: () => {
        const progress = get().progress
        const gameStats = get().gameStats
        let totalStars = 0, bestStreak = 0, totalSolved = 0
        const gamesPlayed = new Set<string>()
        const perfectGames = new Set<string>()

        Object.entries(progress).forEach(([gId, levels]) => {
          Object.entries(levels).forEach(([, lp]) => {
            totalStars += lp.bestStars
            totalSolved += lp.totalCorrect
            bestStreak = Math.max(bestStreak, lp.bestStreak)
            if (lp.completed) {
              gamesPlayed.add(gId)
              if (lp.bestStars >= 3) perfectGames.add(gId)
            }
          })
        })

        return {
          totalStars,
          bestStreak,
          completedLessons: 0,
          speedGamesWon: gameStats['speed-math']?.wins ?? 0,
          quizWins: gameStats['quiz']?.wins ?? 0,
          trueFalseCorrect: gameStats['true-false']?.correct ?? 0,
          gamesPlayed: Array.from(gamesPlayed),
          totalSolved,
          perfectGames: perfectGames.size,
        }
      },

      resetProgress: () => set({ progress: {}, gameStats: {}, sessionHistory: [] }),
    }),
    { name: 'mathjeux-progress' }
  )
)
