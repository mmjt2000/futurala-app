import type { Lesson } from '../../../types';

export const mateL9: Lesson = {
  id: 'mate-l9',
  subjectId: 'matematicas',
  grade: '4to',
  order: 9,
  title: 'Geometría analítica: plano cartesiano, distancia y pendiente',
  objective: 'Ubicar puntos en el plano cartesiano, calcular la distancia entre dos puntos y determinar la pendiente de una recta.',
  explanation: [
    'El plano cartesiano está formado por dos ejes perpendiculares: el eje horizontal (x) y el eje vertical (y), que se cruzan en el origen (0,0).',
    'Un punto se representa con coordenadas (x, y). Ejemplo: el punto A(3, 4) está 3 unidades a la derecha y 4 unidades arriba del origen.',
    'La distancia entre dos puntos A(x₁, y₁) y B(x₂, y₂) se calcula con la fórmula: d = √((x₂ - x₁)² + (y₂ - y₁)²).',
    'La pendiente (m) de una recta mide su inclinación: m = (y₂ - y₁) / (x₂ - x₁).',
    'Si la pendiente es positiva, la recta sube de izquierda a derecha; si es negativa, baja; si es cero, es horizontal; si es indefinida, es vertical.',
    'Ejemplo: la distancia entre A(1, 2) y B(4, 6) es √((4-1)² + (6-2)²) = √(9 + 16) = √25 = 5.',
    'Ejemplo: la pendiente entre A(1, 2) y B(4, 6) es (6-2)/(4-1) = 4/3.',
  ],
  keyConcepts: [
    { term: 'Plano cartesiano', definition: 'Sistema de ejes perpendiculares (x, y) para ubicar puntos.' },
    { term: 'Coordenadas', definition: 'Par ordenado (x, y) que indica la posición de un punto.' },
    { term: 'Distancia entre puntos', definition: 'd = √((x₂-x₁)² + (y₂-y₁)²).' },
    { term: 'Pendiente', definition: 'm = (y₂-y₁)/(x₂-x₁); mide la inclinación de una recta.' },
    { term: 'Origen', definition: 'Punto (0, 0) donde se cruzan los ejes.' },
  ],
  workedExample: {
    statement: 'Calcula la distancia y la pendiente entre A(2, 3) y B(5, 7).',
    steps: [
      'Distancia: d = √((5-2)² + (7-3)²) = √(3² + 4²) = √(9 + 16) = √25 = 5.',
      'Pendiente: m = (7-3)/(5-2) = 4/3.',
    ],
    result: 'Distancia = 5; pendiente = 4/3.',
  },
  summary: [
    'Plano cartesiano: ejes x e y.',
    'Punto: (x, y).',
    'Distancia: d = √((x₂-x₁)² + (y₂-y₁)²).',
    'Pendiente: m = (y₂-y₁)/(x₂-x₁).',
    'Pendiente positiva: sube; negativa: baja; cero: horizontal.',
  ],
  questionIds: ['mate-l9-q1', 'mate-l9-q2', 'mate-l9-q3', 'mate-l9-q4', 'mate-l9-q5', 'mate-l9-q6', 'mate-l9-q7', 'mate-l9-q8'],
  reviewTips: [
    'Dibuja siempre el plano cartesiano para ubicar los puntos.',
    'Aplica las fórmulas paso a paso, sin saltarte las restas.',
  ],
};

