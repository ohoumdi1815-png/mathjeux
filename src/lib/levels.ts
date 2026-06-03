import type { LevelConfig, ProblemType, MathProblem } from './types'
import { generateProblemForLesson, getLessonById } from './curriculum'

export const schoolLevels: LevelConfig[] = [
  {
    id: 'cp', name: 'CP', label: '1ère Année', age: '6-7 ans',
    color: 'from-sky-300 to-blue-400', emoji: '🐣',
    description: 'Addition et soustraction simples',
    operators: ['+', '-'], numberRange: [1, 30], timePerProblem: 15, totalProblems: 8,
  },
  {
    id: 'ce1', name: 'CE1', label: '2ème Année', age: '7-8 ans',
    color: 'from-pink-300 to-pink-400', emoji: '🐱',
    description: 'Nombres jusqu\'à 100',
    operators: ['+', '-'], numberRange: [1, 99], timePerProblem: 12, totalProblems: 8,
  },
  {
    id: 'ce2', name: 'CE2', label: '3ème Année', age: '8-9 ans',
    color: 'from-sky-400 to-blue-500', emoji: '🦊',
    description: 'Multiplication',
    operators: ['+', '-', '×'], numberRange: [1, 50], timePerProblem: 15, totalProblems: 8,
  },
  {
    id: 'cm1', name: 'CM1', label: '4ème Année', age: '9-10 ans',
    color: 'from-pink-400 to-rose-400', emoji: '🦁',
    description: 'Division et opérations avancées',
    operators: ['+', '-', '×', '÷'], numberRange: [1, 100], timePerProblem: 20, totalProblems: 8,
  },
  {
    id: 'cm2', name: '6ème', label: '6ème Année', age: '10-12 ans',
    color: 'from-sky-500 to-blue-600', emoji: '🦅',
    description: 'Programme complet 6ème année - Nombres, fractions, décimaux, géométrie',
    operators: ['+', '-', '×', '÷'], numberRange: [1, 1000], timePerProblem: 25, totalProblems: 10,
  },
]

export const games = [
  { id: 'speed-math', name: 'Course aux Maths', emoji: '⚡', desc: 'Résous des calculs chronométrés', icon: '🏎️' },
  { id: 'quiz', name: 'Quiz Maths', emoji: '🎯', desc: 'Choisis la bonne réponse avec des combos !', icon: '❓' },
  { id: 'true-false', name: 'Vrai ou Faux', emoji: '✅', desc: 'Réponds Vrai ou Faux le plus vite possible !', icon: '⚡' },
]

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getMultLimit(levelId: string): number {
  switch (levelId) {
    case 'ce2': return 9
    case 'cm1': return 12
    case 'cm2': return 20
    default: return 5
  }
}

function getDivLimit(levelId: string): number {
  switch (levelId) {
    case 'cm1': return 9
    case 'cm2': return 12
    default: return 5
  }
}

export function generateProblem(level: LevelConfig, type: ProblemType = 'arithmetic', lessonId?: string): MathProblem {
  const [min, max] = level.numberRange

  if (lessonId) {
    const p = generateProblemForLesson(lessonId)
    if (p) return p
  }

  if (type === 'word') return generateWordProblem(level)
  if (type === 'fraction') return generateFractionProblem(level)

  const op = level.operators[Math.floor(Math.random() * level.operators.length)]
  let a: number, b: number, answer: number

  switch (op) {
    case '+':
      a = randInt(min, max); b = randInt(min, max); answer = a + b; break
    case '-':
      a = randInt(min, max); b = randInt(min, a); answer = a - b; break
    case '×':
      { const l = getMultLimit(level.id)
      a = randInt(2, l)
      b = randInt(2, l)
      answer = a * b }
      break
    case '÷':
      { const l = getDivLimit(level.id)
      b = randInt(2, l)
      const q = randInt(2, l)
      a = b * q
      answer = q }
      break
    default:
      a = randInt(min, max); b = randInt(min, max); answer = a + b
  }

  return { a, b, operator: op as '+' | '-' | '×' | '÷', answer, display: `${a} ${op} ${b}`, type: 'arithmetic' }
}

const moroccanNames = ['Ali', 'Sara', 'Omar', 'Imane', 'Youssef', 'Fatima', 'Karim', 'Nadia', 'Hassan', 'Amina', 'Mehdi', 'Leila', 'Rachid', 'Salma', 'Amine']
const maleNames = new Set(['Ali', 'Omar', 'Youssef', 'Karim', 'Hassan', 'Mehdi', 'Rachid', 'Amine'])
const items = ['pommes', 'billes', 'bonbons', 'crayons', 'dattes', 'fleurs', 'timbres', 'dragées', 'perles', 'images']

function ilOuElle(name: string): string { return maleNames.has(name) ? 'il' : 'elle' }
function lui(name: string): string { return maleNames.has(name) ? 'lui' : 'lui' }
function aTIl(name: string): string { return maleNames.has(name) ? 'a-t-il' : 'a-t-elle' }

function generateWordProblem(level: LevelConfig): MathProblem {
  const name = moroccanNames[Math.floor(Math.random() * moroccanNames.length)]
  const item = items[Math.floor(Math.random() * items.length)]
  const [min, max] = level.numberRange
  const op = level.operators[Math.floor(Math.random() * level.operators.length)]

  let a: number, b: number, answer: number
  let question: string

  switch (op) {
    case '+': {
      a = randInt(Math.max(1, min), Math.min(max, 50))
      b = randInt(Math.max(1, min), Math.min(max - a, 50))
      answer = a + b
      question = `${name} a ${a} ${item}. ${ilOuElle(name)} reçoit ${b} ${item} de plus. Combien ${aTIl(name)} de ${item} en tout ?`
      return { a, b, operator: '+' as const, answer, display: `📝 ${answer}`, question, type: 'word' as ProblemType }
    }
    case '-': {
      a = randInt(Math.max(2, min), Math.min(max, 50))
      b = randInt(1, a)
      answer = a - b
      const friend = moroccanNames.filter(n => n !== name)[Math.floor(Math.random() * (moroccanNames.length - 1))]
      question = `${name} a ${a} ${item}. ${ilOuElle(name)} en donne ${b} à ${friend}. Combien ${lui(name)} reste-t-${ilOuElle(name)} ?`
      return { a, b, operator: '-' as const, answer, display: `📝 ${answer}`, question, type: 'word' as ProblemType }
    }
    case '×': {
      a = randInt(2, 6)
      b = randInt(2, 6)
      answer = a * b
      question = `${name} a ${a} sacs. Chaque sac contient ${b} ${item}. Combien de ${item} ${aTIl(name)} en tout ?`
      return { a, b, operator: '×' as const, answer, display: `📝 ${answer}`, question, type: 'word' as ProblemType }
    }
    case '÷': {
      b = randInt(2, 4)
      const q = randInt(2, 6)
      a = b * q
      answer = q
      question = `${name} partage ${a} ${item} entre ${b} amis. Chaque ami reçoit le même nombre. Combien de ${item} chaque ami reçoit-${ilOuElle(name)} ?`
      return { a, b, operator: '÷' as const, answer, display: `📝 ${answer}`, question, type: 'word' as ProblemType }
    }
    default:
      return generateProblem(level, 'arithmetic')
  }
}

function generateFractionProblem(level: LevelConfig): MathProblem {
  const denom = randInt(2, 8)
  const num = randInt(1, denom - 1)
  const answer = num

  const scenarios = [
    `Quelle fraction du gâteau a été mangée ? 🎂 (${num}/${denom})`,
    `Colorie ${num} case${num > 1 ? 's' : ''} sur ${denom}. Combien de cases coloriées ? 🎨`,
    `Il y a ${denom} enfants. ${num} ont un ballon. Quelle fraction ont un ballon ? ⚽`,
  ]
  const question = scenarios[Math.floor(Math.random() * scenarios.length)]

  return {
    a: num, b: denom, operator: '÷' as const, answer,
    display: `${num}/${denom}`,
    question,
    type: 'fraction' as ProblemType,
  }
}

export function getStars(score: number, total: number): number {
  const pct = total > 0 ? score / total : 0
  return pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0
}


