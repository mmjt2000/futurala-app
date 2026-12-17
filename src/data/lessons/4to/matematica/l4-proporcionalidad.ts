import type { Lesson } from '../../../types';

export const mateL4: Lesson = {
  id: 'mate-l4',
  subjectId: 'matematicas',
  grade: '4to',
  order: 4,
  title: 'Proporcionalidad, porcentajes y regla de tres',
  objective: 'Resolver problemas de porcentajes, proporciones y regla de tres simple en contextos cotidianos.',
  explanation: [
    'Una proporción es una igualdad entre dos razones: a/b = c/d. Cuando dos magnitudes son proporcionales, al aumentar una, la otra aumenta o disminuye en la misma proporción.',
    'Un porcentaje es una fracción de 100. Por ejemplo, 20% significa 20 de cada 100, o 20/100 = 0.20.',
    'Para calcular el porcentaje de un número: multiplica el número por el porcentaje en forma decimal. Ejemplo: 20% de 150 = 0.20 × 150 = 30.',
    'La regla de tres simple permite resolver problemas de proporcionalidad. Si a es a b como c es a x, entonces x = (b × c) / a.',
    'Ejemplo: si 3 kg de manzanas cuestan $45, ¿cuánto costarán 5 kg? Planteamos 3/45 = 5/x, y resolvemos x = (45 × 5) / 3 = 75.',
  ],
  keyConcepts: [
    { term: 'Proporción', definition: 'Igualdad entre dos razones: a/b = c/d.' },
    { term: 'Porcentaje', definition: 'Fracción de 100. Se representa con el símbolo %.' },
    { term: 'Regla de tres', definition: 'Método para resolver problemas de proporcionalidad entre tres valores conocidos y una incógnita.' },
    { term: 'Proporcionalidad directa', definition: 'Cuando al aumentar una magnitud, la otra aumenta en la misma proporción.' },
  ],
  workedExample: {
    statement: 'Si 3 kg de manzanas cuestan $45, ¿cuánto costarán 5 kg?',
    steps: [
      'Planteamos la proporción: 3/45 = 5/x.',
      'Multiplicamos en cruz: 3x = 45 × 5 = 225.',
      'Despejamos: x = 225 / 3 = 75.',
    ],
    result: '$75',
  },
  summary: [
    'Porcentaje = (parte / total) × 100.',
    'Para obtener el porcentaje de un número, multiplica por el decimal equivalente.',
    'Regla de tres: multiplica en cruz y despeja la incógnita.',
    'Verifica que el resultado sea lógico.',
  ],
  questionIds: ['mate-l4-q1', 'mate-l4-q2', 'mate-l4-q3', 'mate-l4-q4', 'mate-l4-q5'],
  reviewTips: [
    'Practica convirtiendo porcentajes a decimales y fracciones.',
    'Resuelve problemas de la vida real (descuentos, propinas, aumentos).',
  ],
};