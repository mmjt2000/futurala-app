import type { Lesson } from '../../../types';

export const mateL10: Lesson = {
  id: 'mate-l10',
  subjectId: 'matematicas',
  grade: '4to',
  order: 10,
  title: 'Sistemas de ecuaciones lineales 2×2',
  objective: 'Resolver sistemas de dos ecuaciones lineales con dos incógnitas por los métodos de sustitución, igualación y reducción.',
  explanation: [
    'Un sistema de ecuaciones lineales 2×2 tiene dos ecuaciones con dos incógnitas. Ejemplo: x + y = 10 y x − y = 2.',
    'La solución es el par (x, y) que satisface ambas ecuaciones al mismo tiempo.',
    'Método de sustitución: despejar una incógnita en una ecuación y sustituirla en la otra.',
    'Método de igualación: despejar la misma incógnita en ambas ecuaciones e igualar las expresiones.',
    'Método de reducción (eliminación): multiplicar una o ambas ecuaciones para que al sumarlas se elimine una incógnita.',
    'Un sistema puede tener: una solución (rectas que se cruzan), ninguna solución (rectas paralelas) o infinitas soluciones (rectas coincidentes).',
  ],
  keyConcepts: [
    { term: 'Sistema 2×2', definition: 'Conjunto de dos ecuaciones lineales con dos incógnitas.' },
    { term: 'Sustitución', definition: 'Despejar una incógnita y reemplazarla en la otra ecuación.' },
    { term: 'Igualación', definition: 'Despejar la misma incógnita en ambas ecuaciones e igualar.' },
    { term: 'Reducción', definition: 'Sumar o restar ecuaciones para eliminar una incógnita.' },
    { term: 'Solución', definition: 'Par (x, y) que satisface ambas ecuaciones.' },
  ],
  workedExample: {
    statement: 'Resuelve: x + y = 10 y x − y = 2.',
    steps: [
      'Sumamos las dos ecuaciones: (x + y) + (x − y) = 10 + 2 → 2x = 12 → x = 6.',
      'Sustituimos x = 6 en la primera: 6 + y = 10 → y = 4.',
      'Verificación: 6 + 4 = 10 ✓ y 6 − 4 = 2 ✓.',
    ],
    result: 'x = 6, y = 4.',
  },
  summary: [
    'Sistema 2×2: dos ecuaciones, dos incógnitas.',
    'Sustitución: despejar y reemplazar.',
    'Igualación: despejar la misma incógnita e igualar.',
    'Reducción: sumar/restar para eliminar una incógnita.',
    'Puede tener 1, 0 o infinitas soluciones.',
  ],
  questionIds: ['mate-l10-q1', 'mate-l10-q2', 'mate-l10-q3', 'mate-l10-q4', 'mate-l10-q5'],
  reviewTips: [
    'Verifica siempre la solución en ambas ecuaciones.',
    'Practica los 3 métodos con sistemas sencillos.',
  ],
};