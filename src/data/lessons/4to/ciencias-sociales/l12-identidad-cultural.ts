import type { Lesson } from '../../../types';

export const socialesL12: Lesson = {
  id: 'soc-l12',
  subjectId: 'ciencias-sociales',
  grade: '4to',
  order: 12,
  title: 'Identidad cultural dominicana y patrimonio',
  objective: 'Reconocer los elementos que conforman la identidad cultural dominicana y valorar el patrimonio histórico y natural del país.',
  explanation: [
    'La identidad cultural es el conjunto de valores, tradiciones, costumbres y símbolos que identifican a un pueblo.',
    'La cultura dominicana es el resultado de la mezcla de tres raíces: taína, española y africana.',
    'La música típica (merengue, bachata) y el carnaval son expresiones destacadas del patrimonio cultural inmaterial.',
    'La gastronomía dominicana (sancocho, mangú, bandera) refleja la fusión de las tres culturas.',
    'El patrimonio histórico incluye monumentos, edificios y sitios como la Zona Colonial de Santo Domingo (Patrimonio de la Humanidad).',
    'El patrimonio natural incluye parques nacionales, playas, montañas y biodiversidad.',
    'La Constitución dominicana protege el patrimonio cultural y natural.',
  ],
  keyConcepts: [
    { term: 'Identidad cultural', definition: 'Conjunto de valores, tradiciones y símbolos que identifican a un pueblo.' },
    { term: 'Patrimonio cultural', definition: 'Bienes materiales e inmateriales que heredamos de nuestros antepasados.' },
    { term: 'Patrimonio natural', definition: 'Áreas naturales y especies que deben conservarse.' },
    { term: 'Mestizaje', definition: 'Mezcla de culturas (taína, española y africana).' },
    { term: 'Zona Colonial', definition: 'Centro histórico de Santo Domingo, Patrimonio de la Humanidad.' },
  ],
  workedExample: {
    statement: '¿Por qué el merengue es parte de la identidad cultural dominicana?',
    steps: [
      'El merengue es un género musical originado en la República Dominicana.',
      'Ha sido transmitido de generación en generación como parte de la tradición.',
      'La UNESCO lo declaró Patrimonio Cultural Inmaterial de la Humanidad en 2016.',
    ],
    result: 'Porque es una expresión tradicional que representa la cultura dominicana.',
  },
  summary: [
    'Identidad cultural: valores, tradiciones, símbolos.',
    'Mezcla: taína + española + africana.',
    'Música y carnaval: patrimonio inmaterial.',
    'Zona Colonial: Patrimonio de la Humanidad.',
    'Patrimonio natural: parques y biodiversidad.',
  ],
  questionIds: ['soc-l12-q1', 'soc-l12-q2', 'soc-l12-q3', 'soc-l12-q4', 'soc-l12-q5'],
  reviewTips: [
    'Identifica ejemplos de patrimonio cultural en tu comunidad.',
    'Memoriza las tres raíces de la cultura dominicana.',
  ],
};