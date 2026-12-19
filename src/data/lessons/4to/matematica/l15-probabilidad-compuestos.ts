import type { Lesson } from '../../../types';

export const mateL15: Lesson = {
  id: 'mate-l15',
  subjectId: 'matematicas',
  grade: '4to',
  order: 15,
  title: 'Introducción a la probabilidad: eventos compuestos',
  objective: 'Comprender la probabilidad de eventos compuestos mediante la regla de la suma, la regla del producto y los diagramas de árbol.',
  explanation: [
    'La probabilidad de un evento es el número de casos favorables dividido entre el número de casos posibles: P(A) = favorables / posibles.',
    'La probabilidad siempre está entre 0 (imposible) y 1 (seguro).',
    'Eventos mutuamente excluyentes: no pueden ocurrir al mismo tiempo. P(A o B) = P(A) + P(B).',
    'Eventos independientes: uno no afecta al otro. P(A y B) = P(A) × P(B).',
    'Eventos complementarios: P(no A) = 1 − P(A).',
    'El diagrama de árbol ayuda a visualizar todas las combinaciones posibles de eventos.',
    'Ejemplo: si lanzas una moneda y un dado, la probabilidad de obtener cara y un 4 es (1/2) × (1/6) = 1/12.',
  ],
  keyConcepts: [
    { term: 'Probabilidad', definition: 'Casos favorables dividido entre casos posibles.' },
    { term: 'Evento mutuamente excluyente', definition: 'Eventos que no pueden ocurrir al mismo tiempo.' },
    { term: 'Evento independiente', definition: 'Evento que no afecta la probabilidad de otro.' },
    { term: 'Evento complementario', definition: 'Lo opuesto a un evento: P(no A) = 1 − P(A).' },
    { term: 'Diagrama de árbol', definition: 'Representación gráfica de todas las combinaciones posibles.' },
  ],
  workedExample: {
    statement: 'Se lanza un dado. ¿Cuál es la probabilidad de obtener un número par o un número mayor que 4?',
    steps: [
      'Pares: 2, 4, 6 → 3 casos.',
      'Mayores que 4: 5, 6 → 2 casos.',
      'El 6 se repite, así que restamos 1: 3 + 2 − 1 = 4 casos favorables.',
      'P = 4/6 = 2/3.',
    ],
    result: '2/3.',
  },
  summary: [
    'P(A) = favorables / posibles.',
    '0 ≤ P ≤ 1.',
    'Mutuamente excluyentes: P(A o B) = P(A) + P(B).',
    'Independientes: P(A y B) = P(A) × P(B).',
    'Complementario: P(no A) = 1 − P(A).',
  ],
  questionIds: ['mate-l15-q1', 'mate-l15-q2', 'mate-l15-q3', 'mate-l15-q4', 'mate-l15-q5'],
  reviewTips: [
    'Dibuja un diagrama de árbol para eventos con dos etapas.',
    'Verifica si los eventos son excluyentes o independientes.',
  ],
};