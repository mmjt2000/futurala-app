import type { Lesson } from '../../../types';

export const cienciasL1: Lesson = {
  id: 'ciencias-l1',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 1,
  title: 'La célula: unidad básica de la vida',
  objective: 'Conocer la estructura y función de la célula animal y vegetal.',
  explanation: [
    'La célula es la unidad básica de todos los seres vivos.',
    'Las células animales tienen: membrana, citoplasma, núcleo, mitocondrias.',
    'Las células vegetales tienen además: pared celular y cloroplastos.',
    'La mitocondria produce energía (ATP) mediante la respiración celular.',
    'Los cloroplastos realizan la fotosíntesis en las células vegetales.',
  ],
  keyConcepts: [
    { term: 'Célula', definition: 'Unidad básica de la vida.' },
    { term: 'Mitocondria', definition: 'Organelo que produce energía (ATP).' },
    { term: 'Cloroplasto', definition: 'Organelo que realiza la fotosíntesis (solo en vegetales).' },
    { term: 'Membrana', definition: 'Capa que rodea y protege la célula.' },
  ],
  workedExample: {
    statement: '¿Qué organelo es responsable de la fotosíntesis?',
    steps: [
      'La fotosíntesis ocurre solo en células vegetales.',
      'El organelo exclusivo de las células vegetales que captura luz es el cloroplasto.',
      'Contiene clorofila, el pigmento verde.',
    ],
    result: 'El cloroplasto.',
  },
  summary: [
    'Célula = unidad de la vida.',
    'Mitocondria = energía.',
    'Cloroplasto = fotosíntesis (vegetales).',
  ],
  questionIds: ['ciencias-l1-q1', 'ciencias-l1-q2', 'ciencias-l1-q3', 'ciencias-l1-q4', 'ciencias-l1-q5'],
  reviewTips: [
    'Diferencia célula animal vs vegetal.',
    'Asocia cada organelo con su función.',
  ],
};