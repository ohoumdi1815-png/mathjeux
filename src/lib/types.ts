export interface MathProblem {
  a: number
  b: number
  operator: '+' | '-' | '×' | '÷'
  answer: number
  display: string
  question?: string
  type?: ProblemType
  lessonId?: string
  concept?: string
  isTrueFalse?: boolean
}

export interface LevelConfig {
  id: string
  name: string
  label: string
  age: string
  color: string
  emoji: string
  description: string
  operators: ('+' | '-' | '×' | '÷')[]
  numberRange: [number, number]
  timePerProblem: number
  totalProblems: number
}

export interface GameResult {
  gameId: string
  levelId: string
  score: number
  total: number
  stars: number
  time: number
  date: string
}

export interface LevelProgress {
  bestStars: number
  bestScore: number
  bestTime: number
  completed: boolean
  attempts: number
  totalCorrect: number
  totalAnswered: number
  currentStreak: number
  bestStreak: number
}

export interface GameProgress {
  [gameId: string]: {
    [levelId: string]: LevelProgress
  }
}

export interface SoundEffect {
  play: () => void
}

export type ProblemType = 'arithmetic' | 'word' | 'fraction'
