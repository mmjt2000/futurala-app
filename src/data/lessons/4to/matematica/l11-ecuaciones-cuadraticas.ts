import type { Lesson } from '../../../types';

export const mateL11: Lesson = {
  id: 'mate-l11',
  subjectId: 'matematicas',
  grade: '4to',
  order: 11,
  title: 'Ecuaciones cuadráticas y función cuadrática',
  objective: 'Resolver ecuaciones cuadráticas por factorización, fórmula general y comprender la parábola como gráfica de la función cuadrática.',
  explanation: [
    'Una ecuación cuadrática tiene la forma ax² + bx + c = 0, con a ≠ 0.',
    'Para resolverla se puede usar factorización, completar el cuadrado o la fórmula general.',
    'La fórmula general: x = (-b ± √(b² - 4ac)) / (2a).',
    'El discriminante Δ = b² - 4ac indica el número de soluciones: si Δ > 0 hay dos soluciones reales; si Δ = 0 una solución doble; si Δ < 0 no hay soluciones reales.',
    'La gráfica de y = ax² + bx + c es una parábola. Si a > 0 se abre hacia arriba; si a < 0, hacia abajo.',
    'El vértice de la parábola está en x = -b / (2a).',
  ],
  keyConcepts: [
    { term: 'Ecuación cuadrática', definition: 'Ecuación de la forma ax² + bx + c = 0 con a ≠ 0.' },
    { term: 'Fórmula general', definition: 'x = (-b ± √(b² - 4ac)) / (2a).' },
    { term: 'Discriminante', definition: 'Δ = b² - 4ac; indica el número de soluciones.' },
    { term: 'Parábola', definition: 'Gráfica de una función cuadrática.' },
    { term: 'Vértice', definition: 'Punto máximo o mínimo de una parábola, en x = -b/(2a).' },
  ],
  workedExample: {
    statement: 'Resuelve x² - 5x + 6 = 0.',
    steps: [
      'a = 1, b = -5, c = 6.',
      'Discriminante: Δ = (-5)² - 4(1)(6) = 25 - 24 = 1.',
      'x = (5 ± √1) / 2 = (5 ± 1) / 2 → x₁ = 3, x₂ = 2.',
    ],
    result: 'x = 3 y x = 2.',
  },
  summary: [
    'Forma: ax² + bx + c = 0.',
    'Fórmula general: x = (-b ± √(b² - 4ac)) / (2a).',
    'Δ > 0: dos soluciones; Δ = 0: una; Δ < 0: ninguna real.',
    'La gráfica es una parábola.',
    'Vértice en x = -b/(2a).',
  ],
  questionIds: ['mate-l11-q1', 'mate-l11-q2', 'mate-l11-q3', 'mate-l11-q4', 'mate-l11-q5'],
  reviewTips: [
    'Verifica siempre la solución sustituyendo en la ecuación.',
    'Practica la fórmula general con coeficientes sencillos.',
  ],
};