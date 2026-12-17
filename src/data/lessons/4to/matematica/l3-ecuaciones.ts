import type { Lesson } from '../../../types';

export const mateL3: Lesson = {
  id: 'mate-l3',
  subjectId: 'matematicas',
  grade: '4to',
  order: 3,
  title: 'Álgebra: ecuaciones de primer grado',
  objective: 'Resolver ecuaciones lineales de la forma ax + b = c, despejando la incógnita y verificando el resultado.',
  explanation: [
    'Una ecuación de primer grado es una igualdad matemática donde la incógnita (generalmente "x") está elevada a la potencia 1.',
    'El objetivo es "despejar" la x, es decir, dejarla sola de un lado de la igualdad.',
    'Regla de oro: lo que se hace de un lado de la ecuación, se debe hacer del otro lado para mantener el equilibrio.',
    'Para despejar, se realizan operaciones inversas: si está sumando, pasa restando; si está multiplicando, pasa dividiendo.',
    'Ejemplo: en 3x + 5 = 20, restamos 5 en ambos lados (3x = 15) y luego dividimos entre 3 (x = 5).',
    'Siempre se debe verificar la solución sustituyendo el valor de x en la ecuación original.',
  ],
  keyConcepts: [
    { term: 'Incógnita', definition: 'El valor desconocido que se busca, usualmente representado por una letra.' },
    { term: 'Miembro', definition: 'Cada una de las dos partes de la igualdad (izquierda y derecha del signo =).' },
    { term: 'Despejar', definition: 'Aislar la incógnita para encontrar su valor numérico.' },
    { term: 'Operación inversa', definition: 'Operación que deshace a otra (suma ↔ resta, multiplicación ↔ división).' },
  ],
  workedExample: {
    statement: 'Resuelve la ecuación: 3x + 5 = 20',
    steps: [
      'Restamos 5 en ambos lados: 3x = 20 - 5 = 15.',
      'Dividimos ambos lados entre 3: x = 15 / 3 = 5.',
      'Verificación: 3(5) + 5 = 15 + 5 = 20. Correcto.',
    ],
    result: 'x = 5',
  },
  summary: [
    'Despejar = dejar la incógnita sola.',
    'Operaciones inversas: suma ↔ resta, multiplicación ↔ división.',
    'Lo que se hace de un lado, se hace del otro.',
    'Verificar siempre la solución.',
  ],
  questionIds: ['mate-l3-q1', 'mate-l3-q2', 'mate-l3-q3', 'mate-l3-q4', 'mate-l3-q5'],
  reviewTips: [
    'Practica con ecuaciones más largas: 4x - 2 = 2x + 8.',
    'Verifica siempre sustituyendo la x en la ecuación original.',
  ],
};