import type { Lesson } from '../../../types';

export const socialesL1: Lesson = {
  id: 'sociales-l1',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 1,
  title: 'Historia dominicana: los taínos y la llegada de Colón',
  objective: 'Conocer la cultura taína y el impacto de la llegada de los españoles en 1492.',
  explanation: [
    'Los taínos eran los habitantes originarios de La Española (hoy RD y Haití) antes de 1492.',
    'Vivían en yucos (aldeas) dirigidas por un cacique.',
    'Su economía se basaba en la agricultura (yuca, maíz) y la pesca.',
    'Cristóbal Colón llegó a La Española el 5 de diciembre de 1492.',
    'El contacto con los españoles trajo enfermedades, explotación y la casi extinción de los taínos.',
  ],
  keyConcepts: [
    { term: 'Taínos', definition: 'Pueblo originario de La Española.' },
    { term: 'Cacique', definition: 'Líder de un yuco (aldea taína).' },
    { term: 'Yuca', definition: 'Principal cultivo taíno, base de la alimentación.' },
    { term: '1492', definition: 'Año de la llegada de Colón a La Española.' },
  ],
  workedExample: {
    statement: '¿Cuál era la principal actividad económica de los taínos?',
    steps: [
      'Los taínos vivían en yucos organizados.',
      'Cultivaban yuca, maíz y batata.',
      'Completaban con pesca y caza.',
      'La agricultura era la base de su economía.',
    ],
    result: 'La agricultura (yuca, maíz).',
  },
  summary: [
    'Taínos = habitantes originarios.',
    'Yucos = aldeas dirigidas por caciques.',
    '1492 = llegada de Colón.',
    'Consecuencia: casi extinción taína.',
  ],
  questionIds: ['sociales-l1-q1', 'sociales-l1-q2', 'sociales-l1-q3', 'sociales-l1-q4', 'sociales-l1-q5'],
  reviewTips: [
    'Asocia cada concepto taíno con su significado.',
    'Recuerda la fecha clave: 5 de diciembre de 1492.',
  ],
};