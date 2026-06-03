export interface Badge {
  id: string
  nom: string
  description: string
  icone: string
  condition: (stats: BadgeStats) => boolean
}

export interface BadgeStats {
  totalStars: number
  bestStreak: number
  completedLessons: number
  speedGamesWon: number
  quizWins: number
  trueFalseCorrect: number
  gamesPlayed: string[]
  totalSolved: number
  perfectGames: number
}

export const badges: Badge[] = [
  { id: 'first-win', nom: 'Première Étoile', description: 'Gagner 1⭐', icone: '⭐', condition: s => s.totalStars >= 1 },
  { id: 'perfect-10', nom: '10 Sans Erreur', description: '10 bonnes réponses à la suite', icone: '🔥', condition: s => s.bestStreak >= 10 },
  { id: 'scholar', nom: 'Érudit', description: 'Terminer 5 leçons', icone: '📚', condition: s => s.completedLessons >= 5 },
  { id: 'speed-demon', nom: 'Démon de la Vitesse', description: '10 parties de vitesse', icone: '⚡', condition: s => s.speedGamesWon >= 10 },
  { id: 'quiz-master', nom: 'Maître du Quiz', description: 'Gagner 10 quizzes', icone: '🎯', condition: s => s.quizWins >= 10 },
  { id: 'true-false-pro', nom: 'Pro du V/F', description: '20 Vrai/Faux justes', icone: '✅', condition: s => s.trueFalseCorrect >= 20 },
  { id: 'all-games', nom: 'Triple Menace', description: 'Jouer aux 3 jeux', icone: '🎮', condition: s => s.gamesPlayed.length >= 3 },
  { id: 'century', nom: 'Centenaire', description: '100 problèmes résolus', icone: '💯', condition: s => s.totalSolved >= 100 },
  { id: 'all-lessons', nom: 'Diplômé 6ème', description: 'Terminer les 10 leçons', icone: '🎓', condition: s => s.completedLessons >= 10 },
  { id: 'perfectionist', nom: 'Perfectionniste', description: '3⭐ aux 3 jeux', icone: '🏅', condition: s => s.perfectGames >= 3 },
]

export function getBadgeStats(progress: Record<string, Record<string, { bestStars: number; completed: boolean; totalCorrect: number; bestStreak: number }>>): BadgeStats {
  let totalStars = 0, bestStreak = 0, totalSolved = 0
  let speedGamesWon = 0, quizWins = 0, trueFalseCorrect = 0
  const gamesPlayed = new Set<string>()
  const completedLessons = new Set<string>()
  const perfectGames = new Set<string>()

  Object.entries(progress).forEach(([gId, levels]) => {
    Object.entries(levels).forEach(([lId, lp]) => {
      totalStars += lp.bestStars
      totalSolved += lp.totalCorrect
      bestStreak = Math.max(bestStreak, lp.bestStreak)
      if (lp.completed) {
        gamesPlayed.add(gId)
        if (lp.bestStars >= 3) perfectGames.add(gId)
      }
      if (lId.startsWith('lesson-')) completedLessons.add(lId)
    })
  })

  return {
    totalStars,
    bestStreak,
    completedLessons: completedLessons.size,
    speedGamesWon,
    quizWins,
    trueFalseCorrect,
    gamesPlayed: Array.from(gamesPlayed),
    totalSolved,
    perfectGames: perfectGames.size,
  }
}
