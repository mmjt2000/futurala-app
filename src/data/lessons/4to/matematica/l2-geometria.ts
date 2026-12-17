import type { Lesson } from '../../../types';

export const mateL2: Lesson = {
  id: 'mate-l2',
  subjectId: 'matematicas',
  grade: '4to',
  order: 2,
  title: 'Geometría: perímetros, áreas y el teorema de Pitágoras',
  objective: 'Calcular perímetros y áreas de figuras básicas y aplicar el teorema de Pitágoras en triángulos rectángulos.',
  explanation: [
    'El perímetro es la suma de las longitudes de todos los lados de una figura. El área es la medida de la superficie que ocupa.',
    'Fórmulas básicas: cuadrado (A = lado²), rectángulo (A = base × altura), triángulo (A = base × altura / 2), círculo (A = π × r², con π ≈ 3.14).',
    'El teorema de Pitágoras dice que en todo triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos: c² = a² + b².',
    'La hipotenusa es el lado opuesto al ángulo recto (el más largo). Los catetos son los lados que forman el ángulo recto.',
  ],
  keyConcepts: [
    { term: 'Perímetro', definition: 'Suma de las longitudes de todos los lados de una figura.' },
    { term: 'Área', definition: 'Medida de la superficie que ocupa una figura.' },
    { term: 'Hipotenusa', definition: 'Lado opuesto al ángulo recto, el más largo del triángulo rectángulo.' },
    { term: 'Cateto', definition: 'Cada uno de los lados que forman el ángulo recto.' },
    { term: 'Teorema de Pitágoras', definition: 'c² = a² + b² en todo triángulo rectángulo.' },
  ],
  workedExample: {
    statement: 'Un triángulo rectángulo tiene catetos de 3 cm y 4 cm. ¿Cuánto mide la hipotenusa?',
    steps: [
      'Fórmula: c² = a² + b².',
      'Sustituimos: c² = 3² + 4² = 9 + 16 = 25.',
      'Despejamos: c = √25 = 5.',
    ],
    result: 'c = 5 cm',
  },
  summary: [
    'Área cuadrado = lado².',
    'Área rectángulo = base × altura.',
    'Área triángulo = (base × altura) / 2.',
    'Área círculo = π × r².',
    'Pitágoras: c² = a² + b².',
  ],
  questionIds: ['mate-l2-q1', 'mate-l2-q2', 'mate-l2-q3', 'mate-l2-q4', 'mate-l2-q5'],
  reviewTips: [
    'Dibuja la figura y anota los datos antes de aplicar la fórmula.',
    'Memoriza las fórmulas de áreas y el teorema de Pitágoras.',
  ],
};