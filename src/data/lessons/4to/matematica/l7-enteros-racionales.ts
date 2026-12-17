import type { Lesson } from '../../../types';

export const mateL7: Lesson = {
  id: 'mate-l7',
  subjectId: 'matematicas',
  grade: '4to',
  order: 7,
  title: 'Números enteros y racionales: operaciones básicas',
  objective: 'Realizar operaciones con números enteros (positivos y negativos) y racionales (fracciones y decimales).',
  explanation: [
    'Los números enteros incluyen los positivos (1, 2, 3...), el cero (0) y los negativos (-1, -2, -3...).',
    'Reglas de signos para la suma: mismo signo → se suman y se conserva el signo; distinto signo → se restan y se conserva el signo del mayor valor absoluto.',
    'Reglas de signos para la multiplicación y división: (+) × (+) = (+), (+) × (-) = (-), (-) × (-) = (+).',
    'Ejemplo: (-3) + (-5) = -8. (-3) + 5 = 2. (-4) × (-2) = 8. (-12) ÷ 3 = -4.',
    'Los números racionales son los que se pueden escribir como fracción a/b (b ≠ 0). Incluyen enteros, fracciones y decimales.',
    'Para sumar fracciones con diferente denominador, se busca el mínimo común múltiplo (mcm). Ejemplo: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.',
    'Un decimal puede convertirse a fracción: 0.75 = 75/100 = 3/4.',
  ],
  keyConcepts: [
    { term: 'Número entero', definition: 'Número que incluye positivos, cero y negativos.' },
    { term: 'Valor absoluto', definition: 'Distancia de un número al cero, siempre positiva.' },
    { term: 'Número racional', definition: 'Número que se puede expresar como fracción a/b.' },
    { term: 'Regla de signos', definition: 'Reglas para operar con números positivos y negativos.' },
    { term: 'mcm', definition: 'Mínimo común múltiplo de dos o más números.' },
  ],
  workedExample: {
    statement: 'Resuelve: (-5) + 8 - (-3) × 2.',
    steps: [
      'Primero la multiplicación: (-3) × 2 = -6.',
      'Reescribimos: (-5) + 8 - (-6) = -5 + 8 + 6.',
      'Sumamos: -5 + 8 = 3. Luego 3 + 6 = 9.',
    ],
    result: '9.',
  },
  summary: [
    'Enteros: positivos, cero y negativos.',
    'Suma: mismo signo se suma, distinto signo se resta.',
    'Multiplicación/división: signos iguales → (+), signos distintos → (-).',
    'Racionales: fracciones a/b.',
    'Convertir decimal a fracción: 0.75 = 3/4.',
  ],
  questionIds: ['mate-l7-q1', 'mate-l7-q2', 'mate-l7-q3', 'mate-l7-q4', 'mate-l7-q5'],
  reviewTips: [
    'Practica con la recta numérica para visualizar negativos.',
    'Repasa las reglas de signos antes de resolver ejercicios.',
  ],
};