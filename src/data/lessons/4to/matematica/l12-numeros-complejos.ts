import type { Lesson } from '../../../types';

export const mateL12: Lesson = {
  id: 'mate-l12',
  subjectId: 'matematicas',
  grade: '4to',
  order: 12,
  title: 'Números complejos: introducción',
  objective: 'Comprender el concepto de número imaginario, la unidad imaginaria i y las operaciones básicas con números complejos.',
  explanation: [
    'Un número complejo tiene la forma a + bi, donde a es la parte real, b es la parte imaginaria, e i es la unidad imaginaria.',
    'La unidad imaginaria se define como i = √(-1), por lo que i² = -1.',
    'Ejemplos: 3 + 2i, -1 + 4i, 5 - i.',
    'Suma y resta: se suman o restan las partes reales y las partes imaginarias por separado. (3 + 2i) + (1 + 4i) = 4 + 6i.',
    'Multiplicación: se aplica la propiedad distributiva y se usa i² = -1. (2 + 3i)(1 + 2i) = 2 + 4i + 3i + 6i² = 2 + 7i - 6 = -4 + 7i.',
    'El conjugado de a + bi es a - bi. El producto de un complejo por su conjugado da un número real: (a + bi)(a - bi) = a² + b².',
    'Los números complejos amplían los números reales y permiten resolver ecuaciones como x² + 1 = 0.',
  ],
  keyConcepts: [
    { term: 'Número complejo', definition: 'Número de la forma a + bi, con a y b reales.' },
    { term: 'Unidad imaginaria', definition: 'i = √(-1), con i² = -1.' },
    { term: 'Parte real', definition: 'El número a en a + bi.' },
    { term: 'Parte imaginaria', definition: 'El número b en a + bi.' },
    { term: 'Conjugado', definition: 'Si z = a + bi, su conjugado es a - bi.' },
  ],
  workedExample: {
    statement: 'Suma (3 + 2i) + (1 + 4i).',
    steps: [
      'Partes reales: 3 + 1 = 4.',
      'Partes imaginarias: 2i + 4i = 6i.',
    ],
    result: '4 + 6i.',
  },
  summary: [
    'Forma: a + bi.',
    'i = √(-1), i² = -1.',
    'Suma/resta: por partes.',
    'Multiplicación: distributiva + i² = -1.',
    'Conjugado de a + bi es a - bi.',
  ],
  questionIds: ['mate-l12-q1', 'mate-l12-q2', 'mate-l12-q3', 'mate-l12-q4', 'mate-l12-q5'],
  reviewTips: [
    'Recuerda siempre i² = -1.',
    'Practica sumas y multiplicaciones con partes reales e imaginarias.',
  ],
};