import type { Lesson } from '../../../types';

export const cienciasL2: Lesson = {
  id: 'nat-l2',
  subjectId: 'ciencias-naturaleza',
  grade: '4to',
  order: 2,
  title: 'Transformación de la materia y la energía',
  objective: 'Comprender los cambios físicos y químicos de la materia y las transformaciones de la energía.',
  explanation: [
    'La materia es todo lo que tiene masa y ocupa un volumen. Puede presentarse en tres estados: sólido, líquido y gaseoso.',
    'Un cambio físico es aquel en el que la sustancia no cambia su naturaleza. Ejemplos: fundir hielo, disolver sal en agua, evaporar alcohol.',
    'Un cambio químico es aquel en el que se forman nuevas sustancias. Ejemplos: quemar madera, oxidar hierro, cocinar un huevo.',
    'La energía es la capacidad de realizar un trabajo. Existen muchas formas: cinética (movimiento), potencial (posición), térmica (calor), química (almacenada en enlaces), eléctrica (corriente de electrones), luminosa (luz).',
    'La ley de conservación de la energía dice que la energía no se crea ni se destruye, solo se transforma de una forma a otra.',
  ],
  keyConcepts: [
    { term: 'Materia', definition: 'Todo lo que tiene masa y ocupa un volumen.' },
    { term: 'Cambio físico', definition: 'Cambio en el que la sustancia no cambia su naturaleza.' },
    { term: 'Cambio químico', definition: 'Cambio en el que se forman nuevas sustancias.' },
    { term: 'Energía', definition: 'Capacidad de realizar un trabajo.' },
    { term: 'Conservación de la energía', definition: 'La energía no se crea ni se destruye, solo se transforma.' },
  ],
  workedExample: {
    statement: '¿Qué tipo de cambio ocurre cuando se quema madera?',
    steps: [
      'Al quemar madera se producen ceniza, dióxido de carbono y vapor de agua.',
      'Se forman nuevas sustancias diferentes a la madera original.',
      'Por lo tanto, es un cambio químico.',
    ],
    result: 'Es un cambio químico.',
  },
  summary: [
    'Estados de la materia: sólido, líquido, gaseoso.',
    'Cambio físico: no cambia la sustancia.',
    'Cambio químico: se forman nuevas sustancias.',
    'Energía: capacidad de realizar trabajo.',
    'La energía se conserva: solo se transforma.',
  ],
  questionIds: ['nat-l2-q1', 'nat-l2-q2', 'nat-l2-q3', 'nat-l2-q4', 'nat-l2-q5'],
  reviewTips: [
    'Clasifica ejemplos cotidianos en cambios físicos o químicos.',
    'Identifica qué tipo de energía hay en cada situación.',
  ],
};