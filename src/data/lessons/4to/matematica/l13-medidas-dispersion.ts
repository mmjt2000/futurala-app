import type { Lesson } from '../../../types';

export const mateL13: Lesson = {
  id: 'mate-l13',
  subjectId: 'matematicas',
  grade: '4to',
  order: 13,
  title: 'Estadística: medidas de dispersión (rango, varianza y desviación típica)',
  objective: 'Calcular e interpretar el rango, la varianza y la desviación típica de un conjunto de datos.',
  explanation: [
    'Las medidas de dispersión indican qué tan separados están los datos respecto a la media.',
    'El rango es la diferencia entre el valor máximo y el mínimo: R = máx − mín.',
    'La varianza mide el promedio de las diferencias al cuadrado respecto a la media: σ² = Σ(xᵢ − μ)² / N.',
    'La desviación típica (o estándar) es la raíz cuadrada de la varianza: σ = √σ².',
    'Una desviación típica pequeña indica que los datos están concentrados cerca de la media; una grande indica mayor dispersión.',
    'Ejemplo: para los datos 2, 4, 6, 8, 10, la media es 6, el rango es 8 y la desviación típica es √8 ≈ 2.83.',
  ],
  keyConcepts: [
    { term: 'Rango', definition: 'Diferencia entre el valor máximo y el mínimo.' },
    { term: 'Varianza', definition: 'Promedio de las diferencias al cuadrado respecto a la media.' },
    { term: 'Desviación típica', definition: 'Raíz cuadrada de la varianza.' },
    { term: 'Media', definition: 'Suma de los datos dividida entre la cantidad de datos.' },
    { term: 'Dispersión', definition: 'Grado de separación de los datos respecto a la media.' },
  ],
  workedExample: {
    statement: 'Calcula el rango de los datos 3, 7, 10, 15, 20.',
    steps: [
      'Máximo = 20.',
      'Mínimo = 3.',
      'Rango = 20 − 3 = 17.',
    ],
    result: 'Rango = 17.',
  },
  summary: [
    'Rango = máximo − mínimo.',
    'Varianza = promedio de (xᵢ − media)².',
    'Desviación típica = √varianza.',
    'Desviación pequeña: datos concentrados.',
    'Desviación grande: datos dispersos.',
  ],
  questionIds: ['mate-l13-q1', 'mate-l13-q2', 'mate-l13-q3', 'mate-l13-q4', 'mate-l13-q5'],
  reviewTips: [
    'Calcula primero la media y luego las diferencias.',
    'No olvides elevar al cuadrado antes de promediar.',
  ],
};