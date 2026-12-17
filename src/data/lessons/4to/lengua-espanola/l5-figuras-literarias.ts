import type { Lesson } from '../../../types';

export const lenL5: Lesson = {
  id: 'len-l5',
  subjectId: 'lengua-espanola',
  grade: '4to',
  order: 5,
  title: 'Figuras literarias y poesía',
  objective: 'Identificar las principales figuras literarias y reconocer los elementos básicos de la poesía.',
  explanation: [
    'Las figuras literarias son recursos expresivos que embellecen el lenguaje y transmiten emociones.',
    'La metáfora compara dos cosas sin usar "como": "Tus ojos son dos luceros".',
    'El símil o comparación usa "como", "cual" o "parece": "Es fuerte como un roble".',
    'La personificación atribuye cualidades humanas a objetos o animales: "El viento susurraba".',
    'La hipérbole exagera intencionalmente: "Te lo he dicho un millón de veces".',
    'La poesía se compone de versos (líneas) y estrofas (conjuntos de versos). La rima puede ser consonante o asonante.',
    'El ritmo y la musicalidad son esenciales en la poesía.',
  ],
  keyConcepts: [
    { term: 'Metáfora', definition: 'Comparación implícita entre dos elementos sin usar "como".' },
    { term: 'Símil', definition: 'Comparación explícita que usa "como", "cual" o "parece".' },
    { term: 'Personificación', definition: 'Atribuir cualidades humanas a objetos o animales.' },
    { term: 'Hipérbole', definition: 'Exageración intencional para enfatizar una idea.' },
    { term: 'Verso', definition: 'Cada una de las líneas que forman un poema.' },
  ],
  workedExample: {
    statement: 'Identifica la figura literaria: "El sol sonreía en las mañanas de verano."',
    steps: [
      'El sol no puede sonreír (no tiene rostro ni emociones humanas).',
      'Se le atribuye una acción humana al sol.',
      'Por lo tanto, es una personificación.',
    ],
    result: 'Personificación.',
  },
  summary: [
    'Metáfora: comparación sin "como".',
    'Símil: comparación con "como".',
    'Personificación: cualidades humanas a objetos.',
    'Hipérbole: exageración.',
    'Poesía: versos y estrofas, con ritmo y rima.',
  ],
  questionIds: ['len-l5-q1', 'len-l5-q2', 'len-l5-q3', 'len-l5-q4', 'len-l5-q5'],
  reviewTips: [
    'Lee poemas e identifica las figuras literarias.',
    'Practica creando tus propias metáforas y símiles.',
  ],
};
