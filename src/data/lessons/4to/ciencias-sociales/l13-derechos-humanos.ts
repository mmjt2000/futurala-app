import type { Lesson } from '../../../types';

export const socialesL13: Lesson = {
  id: 'soc-l13',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 13,
  title: 'Los derechos humanos y los organismos internacionales',
  objective: 'Comprender qué son los derechos humanos, su importancia y el papel de los organismos internacionales que los protegen.',
  explanation: [
    'Los derechos humanos son derechos inherentes a todas las personas, sin distinción de raza, sexo, nacionalidad o religión.',
    'La Declaración Universal de los Derechos Humanos fue proclamada por la ONU en 1948.',
    'Derechos fundamentales: derecho a la vida, a la libertad, a la igualdad, a la educación, a la salud, a la libre expresión.',
    'La Organización de las Naciones Unidas (ONU) fue fundada en 1945 para mantener la paz y proteger los derechos humanos.',
    'Otros organismos: UNICEF (niños), UNESCO (educación y cultura), OMS (salud), OEA (América).',
    'En la República Dominicana, la Constitución protege los derechos fundamentales.',
    'La violación de los derechos humanos es un delito que puede ser juzgado por tribunales internacionales.',
  ],
  keyConcepts: [
    { term: 'Derechos humanos', definition: 'Derechos inherentes a todas las personas.' },
    { term: 'Declaración Universal', definition: 'Documento de la ONU (1948) que proclama los derechos humanos.' },
    { term: 'ONU', definition: 'Organización de las Naciones Unidas, fundada en 1945.' },
    { term: 'UNICEF', definition: 'Organismo de la ONU que protege a los niños.' },
    { term: 'OEA', definition: 'Organización de los Estados Americanos.' },
  ],
  workedExample: {
    statement: '¿Por qué es importante la Declaración Universal de los Derechos Humanos?',
    steps: [
      'Fue proclamada por la ONU en 1948.',
      'Establece los derechos fundamentales de todas las personas.',
      'Sirve de base para las constituciones y leyes de los países.',
    ],
    result: 'Porque protege los derechos fundamentales de todas las personas a nivel mundial.',
  },
  summary: [
    'Derechos humanos: inherentes a todas las personas.',
    'Declaración Universal: ONU, 1948.',
    'ONU: fundada en 1945.',
    'UNICEF: niños; UNESCO: educación; OMS: salud.',
    'La Constitución dominicana protege los derechos fundamentales.',
  ],
  questionIds: ['soc-l13-q1', 'soc-l13-q2', 'soc-l13-q3', 'soc-l13-q4', 'soc-l13-q5'],
  reviewTips: [
    'Memoriza el año de la Declaración Universal (1948).',
    'Asocia cada organismo con su función.',
  ],
};