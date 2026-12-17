import type { Lesson } from '../../../types';

export const mateL5: Lesson = {
  id: 'mate-l5',
  subjectId: 'matematicas',
  grade: '4to',
  order: 5,
  title: 'Estadística y probabilidad: media, mediana y moda',
  objective: 'Calcular e interpretar medidas de tendencia central (media, mediana, moda) y comprender la probabilidad básica.',
  explanation: [
    'La estadística recolecta, organiza e interpreta datos para tomar decisiones.',
    'La media (o promedio) se calcula sumando todos los datos y dividiendo entre la cantidad de datos. Ejemplo: media de 4, 8, 6 = (4+8+6)/3 = 6.',
    'La mediana es el valor central cuando los datos están ordenados. Si hay cantidad par, se promedian los dos centrales. Ejemplo: 2, 5, 7, 9 → mediana = (5+7)/2 = 6.',
    'La moda es el valor que más se repite en un conjunto de datos. Puede haber una moda, varias o ninguna.',
    'La probabilidad mide la posibilidad de que ocurra un evento. Se calcula como casos favorables / casos posibles. Ejemplo: probabilidad de sacar un 3 en un dado = 1/6.',
    'Los gráficos (barras, líneas, circulares) ayudan a visualizar la información de forma clara.',
  ],
  keyConcepts: [
    { term: 'Media (promedio)', definition: 'Suma de los datos dividida entre la cantidad de datos.' },
    { term: 'Mediana', definition: 'Valor central de un conjunto de datos ordenados.' },
    { term: 'Moda', definition: 'Valor que más se repite en un conjunto de datos.' },
    { term: 'Probabilidad', definition: 'Casos favorables dividido entre casos posibles.' },
    { term: 'Gráfico de barras', definition: 'Representación visual de datos mediante barras de diferentes alturas.' },
  ],
  workedExample: {
    statement: 'Calcula la media, mediana y moda de los siguientes datos: 5, 7, 7, 9, 12.',
    steps: [
      'Media: (5 + 7 + 7 + 9 + 12) / 5 = 40 / 5 = 8.',
      'Mediana: datos ordenados 5, 7, 7, 9, 12 → el valor central es 7.',
      'Moda: el número que más se repite es 7 (aparece dos veces).',
    ],
    result: 'Media = 8, Mediana = 7, Moda = 7.',
  },
  summary: [
    'Media = suma / cantidad de datos.',
    'Mediana = valor central (con datos ordenados).',
    'Moda = valor más frecuente.',
    'Probabilidad = casos favorables / casos posibles.',
    'Los gráficos visualizan los datos.',
  ],
  questionIds: ['mate-l5-q1', 'mate-l5-q2', 'mate-l5-q3', 'mate-l5-q4', 'mate-l5-q5'],
  reviewTips: [
    'Ordena siempre los datos antes de calcular la mediana.',
    'Practica con conjuntos de 5 a 7 números.',
    'Recuerda que la probabilidad siempre está entre 0 y 1.',
  ],
};