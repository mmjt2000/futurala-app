import type { SubjectId } from './types';

export const PRUEBAS_NACIONALES = {
  totalQuestions: 168,
  durationSeconds: 4 * 60 * 60,

  distribution: [
    { subjectId: 'lengua-espanola' as SubjectId, questions: 42 },
    { subjectId: 'matematica' as SubjectId, questions: 42 },
    { subjectId: 'ciencias-sociales' as SubjectId, questions: 42 },
    { subjectId: 'ciencias-naturaleza' as SubjectId, questions: 42 },
  ],

  disclaimer: 'Material de preparación y práctica. Las Pruebas Nacionales oficiales y sus reglas deben verificarse en los canales del MINERD cuando se publiquen.',
  referenceNote: 'Estructura basada en el formato de las Pruebas Nacionales de la República Dominicana (4to de secundaria).',
} as const;

export type PruebasNacionales = typeof PRUEBAS_NACIONALES;