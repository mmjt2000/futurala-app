import type { Lesson } from '../../../types';

export const mateL6: Lesson = {
  id: 'mate-l6',
  subjectId: 'matematicas',
  grade: '4to',
  order: 6,
  title: 'Funciones, patrones y sucesiones',
  objective: 'Identificar patrones numéricos, completar sucesiones y comprender el concepto básico de función.',
  explanation: [
    'Un patrón es una regla que se repite en una secuencia de números, figuras o símbolos.',
    'Una sucesión es una lista ordenada de números que siguen un patrón. Ejemplo: 2, 4, 6, 8... (patrón: +2).',
    'Las sucesiones pueden ser aritméticas (se suma o resta una constante) o geométricas (se multiplica o divide por una constante).',
    'Ejemplo de sucesión aritmética: 3, 7, 11, 15... (patrón: +4). El término general es: aₙ = 3 + (n-1) × 4.',
    'Ejemplo de sucesión geométrica: 2, 6, 18, 54... (patrón: ×3).',
    'Una función es una relación que asigna a cada valor de entrada (x) un único valor de salida (y). Ejemplo: y = 2x + 1.',
    'Las funciones se pueden representar con tablas de valores, gráficas o fórmulas.',
  ],
  keyConcepts: [
    { term: 'Patrón', definition: 'Regla que se repite en una secuencia.' },
    { term: 'Sucesión', definition: 'Lista ordenada de números que siguen un patrón.' },
    { term: 'Sucesión aritmética', definition: 'Sucesión en la que se suma o resta una cantidad constante.' },
    { term: 'Sucesión geométrica', definition: 'Sucesión en la que se multiplica o divide por una cantidad constante.' },
    { term: 'Función', definition: 'Relación que asigna a cada entrada un único valor de salida.' },
  ],
  workedExample: {
    statement: 'Encuentra el patrón y el siguiente término de la sucesión: 3, 7, 11, 15, ___.',
    steps: [
      'Diferencia entre términos: 7-3=4, 11-7=4, 15-11=4.',
      'El patrón es sumar 4.',
      'Siguiente término: 15 + 4 = 19.',
    ],
    result: 'Patrón: +4. Siguiente término: 19.',
  },
  summary: [
    'Patrón = regla que se repite.',
    'Sucesión aritmética: suma/resta constante.',
    'Sucesión geométrica: multiplicación/división constante.',
    'Función: cada entrada tiene una única salida.',
    'Se representa con tabla, gráfica o fórmula.',
  ],
  questionIds: ['mate-l6-q1', 'mate-l6-q2', 'mate-l6-q3', 'mate-l6-q4', 'mate-l6-q5'],
  reviewTips: [
    'Busca la diferencia entre términos consecutivos para identificar el patrón.',
    'Practica con tablas de valores para funciones simples.',
  ],
};