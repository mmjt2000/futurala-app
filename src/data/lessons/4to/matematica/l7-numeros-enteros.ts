import type { Lesson } from '../../../types';

export const mateL7: Lesson = {
  id: 'mate-l7',
  subjectId: 'matematicas',
  grade: '4to',
  order: 7,
  title: 'Números enteros: positivos, negativos y valor absoluto',
  objective: 'Comprender y operar con números enteros positivos y negativos, incluyendo la recta numérica y el valor absoluto.',
  explanation: [
    'Los números enteros incluyen positivos (1, 2, 3...), cero (0) y negativos (-1, -2, -3...).',
    'En la recta numérica, los negativos están a la izquierda del cero y los positivos a la derecha.',
    'El valor absoluto es la distancia al cero, siempre positiva: |-5| = 5.',
    'Suma: mismo signo → se suman y se conserva el signo; distinto signo → se restan y se conserva el signo del mayor valor absoluto.',
    'Multiplicación/división: (+) × (+) = (+), (+) × (-) = (-), (-) × (-) = (+).',
    'Ejemplo: (-3) + (-5) = -8. (-3) + 5 = 2. (-4) × (-2) = 8. (-12) ÷ 3 = -4.',
    'Se usan en temperaturas bajo cero, altitudes bajo el nivel del mar, deudas, etc.',
  ],
  keyConcepts: [
    { term: 'Número entero', definition: 'Número que incluye positivos, cero y negativos.' },
    { term: 'Valor absoluto', definition: 'Distancia de un número al cero, siempre positiva.' },
    { term: 'Recta numérica', definition: 'Representación gráfica de los números en una línea.' },
    { term: 'Regla de signos', definition: 'Reglas para operar con números positivos y negativos.' },
    { term: 'Números opuestos', definition: 'Mismo valor absoluto, distinto signo. Ej: 5 y -5.' },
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
    'Valor absoluto: distancia al cero, siempre positiva.',
    'Suma: mismo signo se suma, distinto signo se resta.',
    'Multiplicación/división: signos iguales → (+), distintos → (-).',
    'Se aplican en temperaturas, altitudes y deudas.',
  ],
  questionIds: ['mate-l7-q1', 'mate-l7-q2', 'mate-l7-q3', 'mate-l7-q4', 'mate-l7-q5'],
  reviewTips: [
    'Practica con la recta numérica para visualizar negativos.',
    'Repasa las reglas de signos antes de resolver ejercicios.',
    'Piensa en situaciones reales (temperaturas, deudas) para entender los negativos.',
  ],
};
