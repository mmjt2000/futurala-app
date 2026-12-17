import type { Lesson } from '../../../types';

export const mateL1: Lesson = {
  id: 'mate-l1',
  subjectId: 'matematicas',
  grade: '4to',
  order: 1,
  title: 'Números naturales, fracciones y decimales',
  objective: 'Operar con números naturales, fracciones y decimales en contextos cotidianos.',
  explanation: [
    'Los números naturales son los que usamos para contar: 1, 2, 3, 4, ... Sirven para representar cantidades enteras y positivas.',
    'Una fracción representa una parte de un entero. Se escribe como a/b, donde "a" es el numerador (partes que se toman) y "b" es el denominador (partes iguales en que se divide el entero).',
    'Los números decimales son otra forma de escribir fracciones. Por ejemplo, 0.5 equivale a 1/2, y 0.25 equivale a 1/4.',
    'Para sumar o restar fracciones con distinto denominador, primero se busca un denominador común (el mínimo común múltiplo) y luego se operan los numeradores.',
    'Para multiplicar fracciones, se multiplican numeradores con numeradores y denominadores con denominadores.',
    'Para dividir fracciones, se multiplica la primera por el inverso de la segunda.',
  ],
  keyConcepts: [
    { term: 'Número natural', definition: 'Número que se usa para contar: 1, 2, 3, ...' },
    { term: 'Fracción', definition: 'Parte de un entero, escrita como a/b.' },
    { term: 'Numerador', definition: 'Número de partes que se toman (el de arriba).' },
    { term: 'Denominador', definition: 'Número de partes iguales en que se divide el entero (el de abajo).' },
    { term: 'Número decimal', definition: 'Otra forma de escribir fracciones, usando coma o punto decimal.' },
  ],
  workedExample: {
    statement: 'Calcula 1/4 + 1/2.',
    steps: [
      'Denominadores: 4 y 2. El mcm es 4.',
      'Convertimos: 1/2 = 2/4.',
      'Sumamos: 1/4 + 2/4 = 3/4.',
    ],
    result: '3/4',
  },
  summary: [
    'Naturales: para contar.',
    'Fracción = parte de un entero (a/b).',
    'Para sumar/restar fracciones: denominador común.',
    'Para multiplicar: numerador × numerador, denominador × denominador.',
  ],
  questionIds: ['mate-l1-q1', 'mate-l1-q2', 'mate-l1-q3', 'mate-l1-q4', 'mate-l1-q5'],
  reviewTips: [
    'Practica el mcm con denominadores pequeños.',
    'Convierte fracciones a decimales para comprobar resultados.',
  ],
};