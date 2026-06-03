import type { MathProblem } from './types'

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

export interface Lesson {
  id: string
  title: string
  emoji: string
  color: string
  summary: string
  concepts: string[]
  examples: { question: string; steps: string[]; answer: string }[]
  formulas?: { name: string; formula: string }[]
  relatedGame?: string
  grade: string
}

const lessons: Lesson[] = [
  {
    id: 'nombres-entiers',
    title: 'Nombres entiers jusqu\'aux millions',
    emoji: '🔢',
    color: 'from-sky-400 to-blue-500',
    summary: 'Lire, écrire et décomposer les nombres jusqu\'aux millions. Comprendre la valeur des chiffres selon leur position.',
    concepts: [
      'Un nombre entier est un nombre sans virgule (ex: 3 456)',
      'Tableau de numération : unités, dizaines, centaines, milliers, millions',
      'Décomposition : 3 456 = 3 × 1 000 + 4 × 100 + 5 × 10 + 6 × 1',
      'Comparaison : regarder le nombre de chiffres d\'abord, puis comparer chiffre par chiffre',
      'Rangement : ordre croissant (du plus petit au plus grand) et décroissant',
    ],
    examples: [
      { question: 'Décompose 5 823', steps: ['5 823 a 4 chiffres', '5 est le chiffre des milliers → 5 × 1 000', '8 est le chiffre des centaines → 8 × 100', '2 est le chiffre des dizaines → 2 × 10', '3 est le chiffre des unités → 3 × 1', '5 823 = 5 × 1 000 + 8 × 100 + 2 × 10 + 3 × 1'], answer: '5 823 = 5 000 + 800 + 20 + 3' },
      { question: 'Compare 12 345 et 9 876', steps: ['12 345 a 5 chiffres', '9 876 a 4 chiffres', 'Un nombre avec plus de chiffres est plus grand', '12 345 > 9 876'], answer: '12 345 > 9 876' },
    ],
    formulas: [
      { name: 'Décomposition', formula: 'abcde = a × 10 000 + b × 1 000 + c × 100 + d × 10 + e × 1' },
    ],
    relatedGame: 'speed-math',
    grade: '6ème',
  },
  {
    id: 'fractions',
    title: 'Fractions',
    emoji: '🍕',
    color: 'from-pink-400 to-rose-400',
    summary: 'Comprendre et manipuler les fractions : lecture, représentation, comparaison, simplification.',
    concepts: [
      'Une fraction représente une partie d\'un tout : numérateur/dénominateur',
      'Le dénominateur indique en combien de parts le tout est divisé',
      'Le numérateur indique combien de parts on prend',
      'Fractions équivalentes : 1/2 = 2/4 = 3/6 (multiplier ou diviser par le même nombre)',
      'Comparer des fractions : même dénominateur → comparer les numérateurs',
      'Simplifier : diviser numérateur et dénominateur par un même diviseur',
    ],
    examples: [
      { question: 'Simplifie 8/12', steps: ['8 et 12 sont divisibles par 4', '8 ÷ 4 = 2', '12 ÷ 4 = 3', '8/12 = 2/3'], answer: '2/3' },
      { question: 'Compare 3/7 et 5/7', steps: ['Les dénominateurs sont égaux (7)', 'On compare les numérateurs : 3 < 5', '3/7 < 5/7'], answer: '3/7 < 5/7' },
    ],
    formulas: [
      { name: 'Fraction', formula: 'a/b où a = numérateur, b = dénominateur' },
      { name: 'Fraction équivalente', formula: 'a/b = (a×k)/(b×k)' },
    ],
    relatedGame: 'quiz',
    grade: '6ème',
  },
  {
    id: 'nombres-decimaux',
    title: 'Nombres décimaux',
    emoji: '🎯',
    color: 'from-teal-400 to-emerald-400',
    summary: 'Lire, écrire, comparer et opérer avec les nombres décimaux. Lien avec les fractions.',
    concepts: [
      'Un nombre décimal a une partie entière et une partie décimale séparées par une virgule',
      'Le premier chiffre après la virgule = dixièmes (1/10)',
      'Le deuxième = centièmes (1/100), le troisième = millièmes (1/1 000)',
      '3,45 = 3 + 4/10 + 5/100 = 345/100',
      'Comparer : d\'abord la partie entière, puis les dixièmes, centièmes...',
      'Ajouter des zéros inutiles : 3,5 = 3,50 = 3,500',
    ],
    examples: [
      { question: 'Écris 345/100 en nombre décimal', steps: ['345/100 = 3,45', '3 est la partie entière', '45 est la partie décimale'], answer: '3,45' },
      { question: 'Compare 5,3 et 5,28', steps: ['Partie entière = 5 pour les deux', 'On compare les dixièmes : 3 > 2', '5,3 > 5,28'], answer: '5,3 > 5,28' },
    ],
    formulas: [
      { name: 'Fraction → Décimal', formula: 'a/10 = 0,a  |  a/100 = 0,0a  |  a/1000 = 0,00a' },
    ],
    relatedGame: 'speed-math',
    grade: '6ème',
  },
  {
    id: 'operations-decimaux',
    title: 'Opérations sur les décimaux',
    emoji: '🧮',
    color: 'from-violet-400 to-purple-400',
    summary: 'Addition, soustraction, multiplication et division des nombres décimaux.',
    concepts: [
      'Addition/Soustraction : aligner les virgules, ajouter des zéros si besoin',
      'Multiplication : multiplier sans les virgules, puis placer la virgule',
      'Le nombre de décimales du produit = somme des décimales des facteurs',
      'Division : déplacer la virgule du diviseur pour en faire un entier',
    ],
    examples: [
      { question: 'Calcule 3,5 × 2,4', steps: ['On ignore les virgules : 35 × 24 = 840', '3,5 a 1 décimale, 2,4 a 1 décimale', 'Total : 2 décimales', 'On place la virgule : 8,40'], answer: '8,40' },
      { question: 'Calcule 7,5 + 3,25', steps: ['On aligne les virgules : 7,50 + 3,25', 'On additionne : 7,50 + 3,25 = 10,75'], answer: '10,75' },
    ],
    relatedGame: 'speed-math',
    grade: '6ème',
  },
  {
    id: 'proportionnalite',
    title: 'Proportionnalité et pourcentages',
    emoji: '📊',
    color: 'from-amber-400 to-orange-400',
    summary: 'Reconnaître et utiliser la proportionnalité. Calculer des pourcentages simples.',
    concepts: [
      'Deux grandeurs sont proportionnelles si l\'une s\'obtient en multipliant l\'autre par un même nombre (coefficient)',
      'Tableau de proportionnalité : produit en croix',
      'Pourcentage : % = proportion sur 100',
      '50% = 1/2 = 0,5 — 25% = 1/4 = 0,25 — 10% = 1/10 = 0,1',
      'Calculer un pourcentage : (nombre × pourcentage) ÷ 100',
    ],
    examples: [
      { question: '3 cahiers coûtent 45 DH. Combien coûtent 7 cahiers ?', steps: ['1 cahier = 45 ÷ 3 = 15 DH', '7 cahiers = 7 × 15 = 105 DH'], answer: '105 DH' },
      { question: 'Calcule 20% de 80', steps: ['20% = 20/100 = 0,2', '0,2 × 80 = 16'], answer: '16' },
    ],
    formulas: [
      { name: 'Pourcentage', formula: 'p% = p/100 | p% de N = (N × p) / 100' },
      { name: 'Produit en croix', formula: 'a/b = c/d → a × d = b × c' },
    ],
    relatedGame: 'quiz',
    grade: '6ème',
  },
  {
    id: 'perimetre-aire',
    title: 'Périmètre et Aire',
    emoji: '📐',
    color: 'from-cyan-400 to-sky-400',
    summary: 'Calculer le périmètre et l\'aire des figures géométriques de base.',
    concepts: [
      'Périmètre = longueur du contour d\'une figure',
      'Aire = surface à l\'intérieur de la figure (en unités carrées)',
      'Le périmètre s\'exprime en m, cm, km...',
      'L\'aire s\'exprime en m², cm², km²...',
      'Carré : 4 côtés égaux — Rectangle : côtés opposés égaux',
    ],
    examples: [
      { question: 'Calcule le périmètre et l\'aire d\'un carré de côté 5 cm', steps: ['Périmètre = 5 × 4 = 20 cm', 'Aire = 5 × 5 = 25 cm²'], answer: 'P = 20 cm, A = 25 cm²' },
      { question: 'Calcule l\'aire d\'un rectangle de longueur 8 m et largeur 3 m', steps: ['Aire = Longueur × largeur', 'A = 8 × 3 = 24 m²'], answer: '24 m²' },
    ],
    formulas: [
      { name: 'Périmètre carré', formula: 'P = c × 4' },
      { name: 'Aire carré', formula: 'A = c × c = c²' },
      { name: 'Périmètre rectangle', formula: 'P = (L + l) × 2' },
      { name: 'Aire rectangle', formula: 'A = L × l' },
    ],
    relatedGame: 'quiz',
    grade: '6ème',
  },
  {
    id: 'volumes',
    title: 'Volumes (Cube et Pavé droit)',
    emoji: '📦',
    color: 'from-blue-400 to-indigo-400',
    summary: 'Calculer le volume d\'un cube et d\'un pavé droit. Unités de volume.',
    concepts: [
      'Le volume mesure l\'espace occupé par un solide',
      'Volume du cube : V = c × c × c = c³ (c = côté)',
      'Volume du pavé droit : V = L × l × h (Longueur × largeur × hauteur)',
      'Unités : m³, dm³, cm³ — 1 m³ = 1 000 dm³ = 1 000 000 cm³',
      '1 litre = 1 dm³',
    ],
    examples: [
      { question: 'Calcule le volume d\'un cube de côté 4 cm', steps: ['V = c × c × c', 'V = 4 × 4 × 4 = 64 cm³'], answer: '64 cm³' },
      { question: 'Calcule le volume d\'un pavé droit de dimensions 5 m, 3 m, 2 m', steps: ['V = L × l × h', 'V = 5 × 3 × 2 = 30 m³'], answer: '30 m³' },
    ],
    formulas: [
      { name: 'Volume cube', formula: 'V = c × c × c = c³' },
      { name: 'Volume pavé droit', formula: 'V = L × l × h' },
      { name: 'Conversion', formula: '1 m³ = 1 000 dm³ | 1 L = 1 dm³' },
    ],
    relatedGame: 'quiz',
    grade: '6ème',
  },
  {
    id: 'mesures',
    title: 'Mesures (longueur, masse, capacité)',
    emoji: '📏',
    color: 'from-green-400 to-emerald-400',
    summary: 'Convertir et calculer avec les unités de mesure : longueur, masse, capacité, temps.',
    concepts: [
      'Longueur : km → hm → dam → m → dm → cm → mm (×10 entre chaque)',
      'Masse : t → q → kg → hg → dag → g → dg → cg → mg',
      'Capacité : hL → daL → L → dL → cL → mL',
      'Temps : 1 h = 60 min, 1 min = 60 s, 1 jour = 24 h',
      'Pour convertir : multiplier ou diviser par 10, 100, 1000',
    ],
    examples: [
      { question: 'Convertis 3,5 km en mètres', steps: ['1 km = 1 000 m', '3,5 × 1 000 = 3 500 m'], answer: '3 500 m' },
      { question: 'Convertis 250 cL en litres', steps: ['1 L = 100 cL', '250 ÷ 100 = 2,5 L'], answer: '2,5 L' },
    ],
    formulas: [
      { name: 'Longueur', formula: 'km → hm → dam → m → dm → cm → mm' },
      { name: 'Masse', formula: 't → q → kg → hg → dag → g → dg → cg → mg' },
      { name: 'Capacité', formula: 'hL → daL → L → dL → cL → mL' },
    ],
    relatedGame: 'speed-math',
    grade: '6ème',
  },
  {
    id: 'geometrie',
    title: 'Géométrie : droites, angles, figures',
    emoji: '📐',
    color: 'from-rose-400 to-pink-400',
    summary: 'Reconnaître et tracer des droites parallèles, perpendiculaires. Mesurer des angles.',
    concepts: [
      'Droites perpendiculaires : se coupent en formant un angle droit (90°)',
      'Droites parallèles : ne se coupent jamais, même distance partout',
      'Angle aigu : < 90° — Angle droit : = 90° — Angle obtus : > 90°',
      'Triangle : 3 côtés, somme des angles = 180°',
      'Quadrilatères : carré (4 côtés égaux, 4 angles droits), rectangle (côtés opposés égaux)',
    ],
    examples: [
      { question: 'Un triangle a deux angles de 50° et 60°. Quel est le troisième angle ?', steps: ['Somme des angles = 180°', '180° - 50° - 60° = 70°'], answer: '70°' },
    ],
    formulas: [
      { name: 'Somme des angles triangle', formula: 'a + b + c = 180°' },
    ],
    relatedGame: 'quiz',
    grade: '6ème',
  },
  {
    id: 'statistiques',
    title: 'Traitement de données',
    emoji: '📊',
    color: 'from-yellow-400 to-amber-400',
    summary: 'Lire et construire des tableaux, graphiques et diagrammes. Calculer une moyenne.',
    concepts: [
      'Tableau de données : organiser les informations en lignes et colonnes',
      'Diagramme en bâtons : hauteur proportionnelle à la valeur',
      'Diagramme circulaire : parts proportionnelles aux pourcentages',
      'Moyenne = somme de toutes les valeurs ÷ nombre de valeurs',
      'La moyenne est comprise entre la plus petite et la plus grande valeur',
    ],
    examples: [
      { question: 'Notes : 12, 15, 10, 13, 15. Calcule la moyenne.', steps: ['Somme = 12 + 15 + 10 + 13 + 15 = 65', 'Nombre de notes = 5', 'Moyenne = 65 ÷ 5 = 13'], answer: '13' },
    ],
    formulas: [
      { name: 'Moyenne', formula: 'M = (v₁ + v₂ + ... + vₙ) / n' },
    ],
    relatedGame: 'quiz',
    grade: '6ème',
  },
]

export function getLessons(): Lesson[] {
  return lessons
}

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id)
}

// ─── Problem Generators per Lesson ─────────────────────────

function genNombresEntiers(): MathProblem {
  const a = randInt(100, 9999)
  const b = randInt(100, 9999)
  const op = Math.random() > 0.5 ? '+' : '-'
  const answer = op === '+' ? a + b : Math.max(a, b) - Math.min(a, b)
  const display = op === '+' ? `${a} + ${b}` : `${Math.max(a, b)} - ${Math.min(a, b)}`
  return { a, b, operator: op as '+' | '-', answer, display, lessonId: 'nombres-entiers', concept: 'Addition et soustraction des grands nombres' }
}

function genFractions(): MathProblem {
  const type = Math.floor(Math.random() * 3)
  if (type === 0) {
    // Comparer fractions
    const d1 = randInt(2, 12)
    const d2 = randInt(2, 12)
    const n1 = randInt(1, d1 - 1)
    const n2 = randInt(1, d2 - 1)
    const v1 = n1 / d1
    const v2 = n2 / d2
    const answer = v1 > v2 ? n1 / d1 : v2 >= v1 ? n2 / d2 : n1 / d1
    return { a: n1, b: d1, operator: '÷', answer: v1 > v2 ? 1 : 2, display: `${n1}/${d1} ou ${n2}/${d2} ? → la plus grande`, question: `Compare ${n1}/${d1} et ${n2}/${d2}. Quelle fraction est la plus grande ?`, lessonId: 'fractions', concept: 'Comparaison de fractions' }
  }
  if (type === 1) {
    // Simplifier
    const factors = [2, 3, 4, 5, 6, 7, 8, 9, 10]
    const f = factors[Math.floor(Math.random() * factors.length)]
    const n = randInt(1, 6)
    const num = n * f
    const den = (n + 1) * f
    const gcd = f
    const simplifiedNum = num / gcd
    const simplifiedDen = den / gcd
    return { a: num, b: den, operator: '÷', answer: simplifiedNum, display: `Simplifie ${num}/${den}`, question: `Simplifie la fraction ${num}/${den}`, lessonId: 'fractions', concept: 'Simplification de fractions' }
  }
  // Fraction d'un nombre
  const den = randInt(2, 6)
  const num = randInt(1, den - 1)
  const whole = randInt(2, 6) * den
  const result = round2((num / den) * whole)
  return { a: num, b: den, operator: '×', answer: result, display: `${num}/${den} de ${whole}`, question: `Calcule ${num}/${den} de ${whole}`, lessonId: 'fractions', concept: 'Fraction d\'un nombre' }
}

function genNombresDecimaux(): MathProblem {
  const type = Math.floor(Math.random() * 2)
  if (type === 0) {
    const ent = randInt(1, 99)
    const dec = randInt(1, 99)
    const display = `${ent},${dec < 10 ? '0' + dec : dec}`
    return { a: ent, b: dec, operator: '+', answer: round2(parseFloat(`${ent}.${dec < 10 ? '0' + dec : dec}`)), display, question: `Quel nombre décimal est représenté par ${ent} unités et ${dec} centièmes ?`, lessonId: 'nombres-decimaux', concept: 'Lire et écrire les décimaux' }
  }
  const vals = [parseFloat((Math.random() * 100).toFixed(2)), parseFloat((Math.random() * 100).toFixed(2))]
  const a = Math.max(vals[0], vals[1])
  const b = Math.min(vals[0], vals[1])
  return { a: a * 100, b: b * 100, operator: '-', answer: a > b ? 1 : 2, display: `Compare ${a} et ${b}`, question: `Quel nombre est le plus grand : ${a} ou ${b} ?`, lessonId: 'nombres-decimaux', concept: 'Comparaison des décimaux' }
}

function genOperationsDecimaux(): MathProblem {
  const a = parseFloat((Math.random() * 50 + 0.5).toFixed(1))
  const b = parseFloat((Math.random() * 50 + 0.5).toFixed(1))
  const op = Math.random() > 0.5 ? '+' : '-'
  const answer = op === '+' ? a + b : a - b
  const display = op === '+' ? `${a} + ${b}` : `${Math.max(a, b)} - ${Math.min(a, b)}`
  return { a: a * 10, b: b * 10, operator: op as '+' | '-', answer: round2(parseFloat((op === '+' ? a + b : Math.max(a, b) - Math.min(a, b)).toFixed(1))), display, lessonId: 'operations-decimaux', concept: 'Addition et soustraction des décimaux' }
}

function genProportionnalite(): MathProblem {
  const type = Math.floor(Math.random() * 2)
  if (type === 0) {
    const price = randInt(2, 20)
    const qty = randInt(2, 10)
    const total = price * qty
    return { a: price, b: qty, operator: '×', answer: total, display: `${qty} × ${price} DH`, question: `Un cahier coûte ${price} DH. Combien coûtent ${qty} cahiers ?`, lessonId: 'proportionnalite', concept: 'Proportionnalité' }
  }
  const pct = [10, 20, 25, 50, 75][Math.floor(Math.random() * 5)]
  const num = randInt(2, 20) * (100 / pct)
  const answer = round2((num * pct) / 100)
  return { a: num, b: pct, operator: '÷', answer, display: `${pct}% de ${num}`, question: `Calcule ${pct}% de ${num}`, lessonId: 'proportionnalite', concept: 'Pourcentages' }
}

function genPerimetreAire(): MathProblem {
  const type = Math.floor(Math.random() * 2)
  if (type === 0) {
    const c = randInt(3, 15)
    return { a: c, b: c, operator: '×', answer: c * 4, display: `Carré de côté ${c} cm`, question: `Calcule le périmètre d'un carré de côté ${c} cm`, lessonId: 'perimetre-aire', concept: 'Périmètre du carré' }
  }
  const L = randInt(4, 20)
  const l = randInt(2, Math.min(L - 1, 15))
  const area = L * l
  return { a: L, b: l, operator: '×', answer: area, display: `Rectangle ${L} × ${l}`, question: `Calcule l'aire d'un rectangle de longueur ${L} m et largeur ${l} m`, lessonId: 'perimetre-aire', concept: 'Aire du rectangle' }
}

function genVolumes(): MathProblem {
  const type = Math.floor(Math.random() * 2)
  if (type === 0) {
    const c = randInt(2, 8)
    return { a: c, b: c, operator: '×', answer: c * c * c, display: `Cube de côté ${c} cm`, question: `Calcule le volume d'un cube de côté ${c} cm`, lessonId: 'volumes', concept: 'Volume du cube' }
  }
  const L = randInt(2, 10)
  const l = randInt(2, 8)
  const h = randInt(2, 6)
  return { a: L * l, b: h, operator: '×', answer: L * l * h, display: `Pavé ${L} × ${l} × ${h}`, question: `Calcule le volume d'un pavé droit de dimensions ${L} m, ${l} m, ${h} m`, lessonId: 'volumes', concept: 'Volume du pavé droit' }
}

function genMesures(): MathProblem {
  const conversions = [
    { from: 'km', to: 'm', factor: 1000, label: 'km → m' },
    { from: 'm', to: 'cm', factor: 100, label: 'm → cm' },
    { from: 'kg', to: 'g', factor: 1000, label: 'kg → g' },
    { from: 'L', to: 'cL', factor: 100, label: 'L → cL' },
    { from: 'h', to: 'min', factor: 60, label: 'h → min' },
  ]
  const c = conversions[Math.floor(Math.random() * conversions.length)]
  const val = randInt(1, 50)
  const answer = val * c.factor
  return { a: val, b: c.factor, operator: '×', answer, display: `Convertir ${val} ${c.from}`, question: `Convertis ${val} ${c.from} en ${c.to}`, lessonId: 'mesures', concept: `Conversion ${c.label}` }
}

function genGeometrie(): MathProblem {
  const a = randInt(20, 80)
  const b = randInt(20, Math.min(180 - a - 20, 80))
  const c = 180 - a - b
  return { a, b, operator: '+', answer: c, display: `Angles : ${a}°, ${b}°, ?`, question: `Un triangle a deux angles de ${a}° et ${b}°. Quel est le troisième angle ?`, lessonId: 'geometrie', concept: 'Somme des angles d\'un triangle' }
}

function genStatistiques(): MathProblem {
  const count = randInt(3, 6)
  const nums = Array.from({ length: count }, () => randInt(5, 20))
  const sum = nums.reduce((s, v) => s + v, 0)
  const avg = round2(sum / count)
  return { a: sum, b: count, operator: '÷', answer: avg, display: `Moyenne de ${nums.join(', ')}`, question: `Calcule la moyenne des nombres : ${nums.join(', ')}`, lessonId: 'statistiques', concept: 'Calcul de la moyenne' }
}

// ─── True/False Statement Generators ───────────────────────

function genTFNombresEntiers(): MathProblem {
  const a = randInt(100, 9999)
  const b = randInt(100, a)
  const isTrue = Math.random() > 0.5
  const statements = [
    { s: `${a} > ${b}`, a: 1 },
    { s: `${a} < ${b}`, a: 0 },
    { s: `${b} est plus petit que ${a}`, a: 1 },
    { s: `${a} a ${String(a).length} chiffres`, a: 1 },
    { s: `Le chiffre des centaines de ${a} est ${Math.floor(a / 100) % 10}`, a: 1 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  const vrai = Math.random() > 0.3 ? stmt.a : 1 - stmt.a
  return { a, b, operator: '+', answer: vrai, display: stmt.s, isTrueFalse: true, lessonId: 'nombres-entiers', concept: 'Vrai ou Faux sur les nombres' }
}

function genTFFractions(): MathProblem {
  const d = randInt(2, 10)
  const n = randInt(1, d - 1)
  const d2 = randInt(2, 10)
  const n2 = randInt(1, d2 - 1)
  const f1 = n / d
  const f2 = n2 / d2
  const statements = [
    { s: `${n}/${d} est une fraction`, a: 1 },
    { s: `${n}/${d} = ${(n/d).toFixed(2)}`, a: 1 },
    { s: `Le numérateur de ${n}/${d} est ${n}`, a: 1 },
    { s: `${n}/${d} > ${(n+1)}/${d}`, a: 0 },
    { s: `${n}/${d} = ${n*2}/${d*2}`, a: 1 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  const vrai = Math.random() > 0.3 ? stmt.a : 1 - stmt.a
  return { a: n, b: d, operator: '÷', answer: vrai, display: stmt.s, isTrueFalse: true, lessonId: 'fractions', concept: 'Vrai ou Faux sur les fractions' }
}

function genTFDecimaux(): MathProblem {
  const a = parseFloat((Math.random() * 100).toFixed(2))
  const b = parseFloat((Math.random() * 100).toFixed(2))
  const statements = [
    { s: `3,5 est un nombre décimal`, a: 1 },
    { s: `5,7 > 5,07`, a: 1 },
    { s: `0,5 = 5/10`, a: 1 },
    { s: `4,20 = 4,2`, a: 1 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  const vrai = Math.random() > 0.3 ? stmt.a : 1 - stmt.a
  return { a: a * 100, b: b * 100, operator: '+', answer: vrai, display: stmt.s, isTrueFalse: true, lessonId: 'nombres-decimaux', concept: 'Vrai ou Faux sur les décimaux' }
}

function genTFProportionnalite(): MathProblem {
  const statements = [
    { s: `50% = 1/2`, a: 1 },
    { s: `25% = 1/4`, a: 1 },
    { s: `10% de 100 = 10`, a: 1 },
    { s: `75% = 3/4`, a: 1 },
    { s: `20% de 50 = 20`, a: 0 },
    { s: `Si 3 cahiers coûtent 30 DH, 1 cahier coûte 10 DH`, a: 1 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  return { a: 0, b: 0, operator: '+', answer: stmt.a, display: stmt.s, isTrueFalse: true, lessonId: 'proportionnalite', concept: 'Vrai ou Faux : proportionnalité' }
}

function genTFGeometrie(): MathProblem {
  const statements = [
    { s: `Un carré a 4 côtés égaux`, a: 1 },
    { s: `Un rectangle a 4 angles droits`, a: 1 },
    { s: `Un triangle a 3 côtés`, a: 1 },
    { s: `Un angle droit mesure 90°`, a: 1 },
    { s: `Un angle aigu est plus grand qu'un angle droit`, a: 0 },
    { s: `La somme des angles d'un triangle = 180°`, a: 1 },
    { s: `Deux droites parallèles se coupent`, a: 0 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  return { a: 0, b: 0, operator: '+', answer: stmt.a, display: stmt.s, isTrueFalse: true, lessonId: 'geometrie', concept: 'Vrai ou Faux : géométrie' }
}

function genTFMesures(): MathProblem {
  const statements = [
    { s: `1 km = 1 000 m`, a: 1 },
    { s: `1 kg = 1 000 g`, a: 1 },
    { s: `1 L = 100 cL`, a: 1 },
    { s: `1 h = 60 min`, a: 1 },
    { s: `1 m = 100 cm`, a: 1 },
    { s: `1 m³ = 1 000 L`, a: 1 },
    { s: `1 cm = 10 mm`, a: 1 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  const vrai = Math.random() > 0.2 ? stmt.a : 1 - stmt.a
  return { a: 0, b: 0, operator: '+', answer: vrai, display: stmt.s, isTrueFalse: true, lessonId: 'mesures', concept: 'Vrai ou Faux : mesures' }
}

function genTFPerimetreAire(): MathProblem {
  const statements = [
    { s: `Le périmètre d'un carré de côté 5 cm est 20 cm`, a: 1 },
    { s: `L'aire d'un rectangle de 4 m sur 3 m est 12 m²`, a: 1 },
    { s: `Le périmètre s'exprime en m²`, a: 0 },
    { s: `L'aire d'un carré de côté 3 cm est 9 cm²`, a: 1 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  const vrai = Math.random() > 0.3 ? stmt.a : 1 - stmt.a
  return { a: 0, b: 0, operator: '+', answer: vrai, display: stmt.s, isTrueFalse: true, lessonId: 'perimetre-aire', concept: 'Vrai ou Faux : périmètre et aire' }
}

function genTFStatistiques(): MathProblem {
  const statements = [
    { s: `La moyenne de 10, 20, 30 est 20`, a: 1 },
    { s: `La moyenne est toujours plus grande que la plus grande valeur`, a: 0 },
    { s: `Un diagramme en bâtons représente des données`, a: 1 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  return { a: 0, b: 0, operator: '+', answer: stmt.a, display: stmt.s, isTrueFalse: true, lessonId: 'statistiques', concept: 'Vrai ou Faux : statistiques' }
}

function genTFVolumes(): MathProblem {
  const statements = [
    { s: `Le volume d'un cube de côté 2 cm est 8 cm³`, a: 1 },
    { s: `1 litre = 1 dm³`, a: 1 },
    { s: `Le volume d'un pavé de 2×3×4 m est 24 m³`, a: 1 },
    { s: `Le volume se mesure en m²`, a: 0 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  return { a: 0, b: 0, operator: '+', answer: stmt.a, display: stmt.s, isTrueFalse: true, lessonId: 'volumes', concept: 'Vrai ou Faux : volumes' }
}

function genTFOperationsDecimaux(): MathProblem {
  const statements = [
    { s: `3,5 + 2,5 = 6`, a: 1 },
    { s: `7,2 - 3,2 = 4`, a: 1 },
    { s: `5,3 + 1,7 = 7`, a: 1 },
    { s: `10,5 - 5,5 = 5`, a: 1 },
  ]
  const stmt = statements[Math.floor(Math.random() * statements.length)]
  const vrai = Math.random() > 0.3 ? stmt.a : 1 - stmt.a
  return { a: 0, b: 0, operator: '+', answer: vrai, display: stmt.s, isTrueFalse: true, lessonId: 'operations-decimaux', concept: 'Vrai ou Faux : opérations' }
}

export function generateTrueFalse(lessonId: string): MathProblem | null {
  const gens: Record<string, () => MathProblem> = {
    'nombres-entiers': genTFNombresEntiers,
    'fractions': genTFFractions,
    'nombres-decimaux': genTFDecimaux,
    'operations-decimaux': genTFOperationsDecimaux,
    'proportionnalite': genTFProportionnalite,
    'perimetre-aire': genTFPerimetreAire,
    'volumes': genTFVolumes,
    'mesures': genTFMesures,
    'geometrie': genTFGeometrie,
    'statistiques': genTFStatistiques,
  }
  const gen = gens[lessonId]
  return gen ? gen() : null
}

export function generateProblemForLesson(lessonId: string): MathProblem | null {
  const generators: Record<string, () => MathProblem> = {
    'nombres-entiers': genNombresEntiers,
    'fractions': genFractions,
    'nombres-decimaux': genNombresDecimaux,
    'operations-decimaux': genOperationsDecimaux,
    'proportionnalite': genProportionnalite,
    'perimetre-aire': genPerimetreAire,
    'volumes': genVolumes,
    'mesures': genMesures,
    'geometrie': genGeometrie,
    'statistiques': genStatistiques,
  }
  const gen = generators[lessonId]
  return gen ? gen() : null
}
