import type { Lesson } from '../../../types';

export const mateL14: Lesson = {
  id: 'mate-l14',
  subjectId: 'matematicas',
  grade: '4to',
  order: 14,
  title: 'Ecuaciones exponenciales y logarítmicas: introducción',
  objective: 'Comprender el concepto de logaritmo y resolver ecuaciones exponenciales y logarítmicas sencillas.',
  explanation: [
    'Una ecuación exponencial tiene la incógnita en el exponente. Ejemplo: 2^x = 8.',
    'Para resolverla, se intenta expresar ambos lados con la misma base: 2^x = 2^3 → x = 3.',
    'El logaritmo es la operación inversa de la exponenciación: si b^x = y, entonces log_b(y) = x.',
    'Logaritmo común: log₁₀(x), también escrito como log(x). Logaritmo natural: ln(x) = log_e(x), donde e ≈ 2.718.',
    'Propiedades de los logaritmos: log(ab) = log(a) + log(b); log(a/b) = log(a) − log(b); log(a^n) = n·log(a).',
    'Ejemplo: resolver 3^x = 81 → 3^x = 3^4 → x = 4.',
    'Ejemplo: resolver log₂(x) = 5 → x = 2^5 = 32.',
  ],
  keyConcepts: [
    { term: 'Ecuación exponencial', definition: 'Ecuación con la incógnita en el exponente.' },
    { term: 'Logaritmo', definition: 'Operación inversa de la exponenciación: log_b(y) = x si b^x = y.' },
    { term: 'Logaritmo común', definition: 'Logaritmo en base 10: log(x).' },
    { term: 'Logaritmo natural', definition: 'Logaritmo en base e: ln(x).' },
    { term: 'Propiedades de logaritmos', definition: 'log(ab)=log a + log b; log(a/b)=log a − log b; log(a^n)=n log a.' },
  ],
  workedExample: {
    statement: 'Resuelve 2^x = 32.',
    steps: [
      'Expresamos 32 como potencia de 2: 32 = 2^5.',
      'Entonces 2^x = 2^5.',
      'Como las bases son iguales, x = 5.',
    ],
    result: 'x = 5.',
  },
  summary: [
    'Exponencial: incógnita en el exponente.',
    'Misma base → igualar exponentes.',
    'Logaritmo: inverso de la exponenciación.',
    'log_b(y) = x ⇔ b^x = y.',
    'Propiedades: producto, cociente, potencia.',
  ],
  questionIds: ['mate-l14-q1', 'mate-l14-q2', 'mate-l14-q3', 'mate-l14-q4', 'mate-l14-q5'],
  reviewTips: [
    'Memoriza las potencias de 2, 3 y 5.',
    'Practica convertir entre forma exponencial y logarítmica.',
  ],
};